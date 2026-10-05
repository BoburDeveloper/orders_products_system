\<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-6 relative">

    <ClientOnly>
      <Teleport to="#header-actions">
        <button @click="openCreateForm" class="bg-[#1A3458] text-white px-4 py-1.5 rounded-md text-sm flex items-center gap-2 hover:bg-[#2a4165] transition shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Добавить категорию
        </button>
      </Teleport>
    </ClientOnly>

    <div class="relative">
      <h2 class="text-lg font-bold text-gray-900 mb-4">#Категории</h2>

      <div v-if="isUpdatingOrder" class="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-50 flex items-center justify-center rounded-lg transition-opacity duration-300">
        <div class="flex gap-3 bg-white px-6 py-4 rounded-full shadow-lg border border-gray-100">
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0s;"></div>
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0.15s;"></div>
          <div class="w-3.5 h-3.5 rounded-full animate-bounce" style="background-color: #1A3458; animation-delay: 0.3s;"></div>
        </div>
      </div>

      <div v-if="pending && !treeData.length" class="text-gray-500 text-sm">Загрузка списка...</div>

      <div v-else class="relative">
        <div v-if="isCreating" class="mb-4 border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
          <div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] border-b border-gray-200">
            <span class="text-sm font-bold text-[#1A3458]">Создание новой категории</span>
            <button @click="isCreating = false" class="text-sm text-gray-400 hover:text-red-500 transition-colors">Отменить</button>
          </div>
          <div class="px-5 py-6">
            <CategoryForm :isCreate="true" @created="handleCategoryCreated" />
          </div>
        </div>

        <div ref="mainContainerRef">
          <CategoryNestedList
              :list="treeData"
              :activeCategoryId="activeCategoryId"
              @toggle-accordion="toggleAccordion"
              @refresh-data="refreshData"
              @drag-end="handleDragEnd"
              @make-child="handleMakeChildEvent"
              @detach-parent="handleDetachEvent"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref, watch } from 'vue'
import CategoryNestedList from '~/components/CategoryNestedList.vue'

const { baseUrl } = useAuth()
const { showToast } = useToast()

const activeCategoryId = ref(null)
const isCreating = ref(false)
const isUpdatingOrder = ref(false)
const treeData = ref([])
const mainContainerRef = ref(null)

const { data: categoriesResponse, pending, refresh } = await useFetch(`${baseUrl}/api/settings/list/categories/1?sort_column=sort&sort_type=asc`, {
  server: false,
  lazy: true,
  credentials: 'include',
  headers: { 'Accept': 'application/json' }
})

const buildTree = (items) => {
  const tree = []
  const lookup = {}

  items.forEach(item => {
    lookup[item.id] = { ...item, children: [] }
  })

  items.forEach(item => {
    if (item.parent_id && lookup[item.parent_id]) {
      lookup[item.parent_id].children.push(lookup[item.id])
    } else {
      tree.push(lookup[item.id])
    }
  })

  const sortTree = (nodes) => {
    nodes.sort((a, b) => a.sort - b.sort)
    nodes.forEach(node => sortTree(node.children))
  }
  sortTree(tree)

  return tree
}

watch(() => categoriesResponse.value, (newVal) => {
  if (newVal?.data) {
    treeData.value = buildTree(newVal.data)
  }
}, { immediate: true, deep: true })

// Tugma bosilganda ishlaydigan maxsus funksiya
const handleMakeChildEvent = async (childId, parentId) => {
  isUpdatingOrder.value = true

  let movedNode = null

  // 1. Elementni eskiz joyidan sug'urib olamiz
  const extractAndUpdate = (nodes) => {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id == childId) {
        movedNode = nodes.splice(i, 1)[0]
        break
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        extractAndUpdate(nodes[i].children)
        if (movedNode) break
      }
    }
  }

  extractAndUpdate(treeData.value)

  if (movedNode) {
    movedNode.parent_id = Number(parentId)

    // 2. Yangi otasining children massiviga qo'shamiz va aniq has_children = 1 qilamiz
    const insertIntoParent = (nodes) => {
      for (let node of nodes) {
        if (node.id == parentId) {
          node.has_children = 1 // <-- Otaning has_children maydoni 1 qilib belgilanmoqda
          if (!node.children) node.children = []
          node.children.push(movedNode)
          return true
        }
        if (node.children && node.children.length > 0) {
          if (insertIntoParent(node.children)) return true
        }
      }
      return false
    }

    insertIntoParent(treeData.value)
  }

  await sendUpdateToBackend(Number(childId))
}

const handleDragEnd = async (event) => {
  if (!event) return

  const { oldIndex, newIndex, to, from } = event

  // Agar bir xil joyda tashlab yuborilgan bo'lsa, hech narsa qilmaymiz
  if (oldIndex === newIndex && from === to) return

  // Agar root (asosiy) darajada drag qilingan bo'lsa
  if (from === to && from === mainContainerRef.value?.querySelector('.w-full')) {
    const movedItem = treeData.value.splice(oldIndex, 1)[0]
    treeData.value.splice(newIndex, 0, movedItem)
  }

  const draggedId = event.item ? event.item.getAttribute('data-id') : null
  await sendUpdateToBackend(draggedId ? Number(draggedId) : null)
}

// Bazaga so'rov yuborish uchun umumiy yordamchi funksiya
const sendUpdateToBackend = async (draggedId) => {
  isUpdatingOrder.value = true
  const flatUpdates = []
  let globalSort = 1

  // treeData'ni to'g'ridan-to'g'ri o'qib, barcha maydonlarni (name, sort, parent_id, has_children) to'g'ri yig'amiz
  const processNodes = (nodes, parentId = null) => {
    if (!nodes || !Array.isArray(nodes)) return

    nodes.forEach((node) => {
      const currentSort = globalSort++
      const hasChildren = (node.children && node.children.length > 0) || node.parent_id === null && treeData.value.some(n => n.parent_id === node.id) ? 1 : 0

      flatUpdates.push({
        id: Number(node.id),
        name_uz: node.name_uz || '',
        name_ru: node.name_ru || '',
        additional_title_uz: node.additional_title_uz || '',
        additional_title_ru: node.additional_title_ru || '',
        parent_id: parentId ? Number(parentId) : null,
        sort: currentSort,
        has_children: hasChildren,
        status: node.status !== undefined ? node.status : 1
      })

      if (hasChildren && node.children) {
        processNodes(node.children, node.id)
      }
    })
  }

  processNodes(treeData.value, null)

  if (!draggedId && flatUpdates.length > 0) {
    draggedId = flatUpdates[0].id
  }

  const draggedItem = flatUpdates.find(item => item.id == draggedId) || flatUpdates[0]

  try {
    const csrfToken = useCookie('XSRF-TOKEN').value

    const res = await $fetch(`${baseUrl}/api/settings/multiple/update/categories/${draggedId}`, {
      method: 'PATCH',
      body: {
        ...draggedItem,
        categories: flatUpdates
      },
      credentials: 'include',
      headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken }
    })

    showToast(res.message || "Тартиб муваффақиятли сақланди!", 3000, 'green')
    await refreshData()
  } catch (error) {
    const status = error.response?.status || error.statusCode
    if (status === 422 && error.data?.errors) {
      const firstKey = Object.keys(error.data.errors)[0]
      showToast(`Ошибка: ${error.data.errors[firstKey][0]}`, 4000, 'orange')
    } else {
      showToast("Тартибни сақлашда хатолик юз берди", 4000, 'orange')
    }
    await refreshData()
  } finally {
    isUpdatingOrder.value = false
  }
}

// Ota kategoriyadan chiqarish (root darajaga qaytarish)
const handleDetachEvent = async (childId) => {
  isUpdatingOrder.value = true

  let detachedNode = null
  let oldParentNode = null

  // 1. Child elementni topib, ota kategoriyasining children massividan sug'urib olamiz
  const findAndRemove = (nodes, parent = null) => {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id == childId) {
        detachedNode = nodes.splice(i, 1)[0]
        oldParentNode = parent
        break
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        findAndRemove(nodes[i].children, nodes[i])
        if (detachedNode) break
      }
    }
  }

  findAndRemove(treeData.value)

  if (detachedNode) {
    // Parent ID ni null qilamiz
    detachedNode.parent_id = null
    // Root darajaning oxiriga qo'shamiz
    treeData.value.push(detachedNode)

    // 2. Agar oldingi otasining boshqa bolalari qolmagan bo'lsa, has_children = 0 qilamiz
    if (oldParentNode) {
      if (!oldParentNode.children || oldParentNode.children.length === 0) {
        oldParentNode.has_children = 0
      }
    }
  }

  // 3. O'zgarishlarni bazaga yuboramiz
  await sendUpdateToBackend(Number(childId))
}

const openCreateForm = () => {
  activeCategoryId.value = null
  isCreating.value = true
}

const toggleAccordion = (id) => {
  isCreating.value = false
  activeCategoryId.value = activeCategoryId.value === id ? null : id
}

const handleCategoryCreated = async () => {
  isCreating.value = false
  await refreshData()
}

const refreshData = async () => {
  await refresh()
}
</script>