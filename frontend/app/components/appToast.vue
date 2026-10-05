<template>
  <ClientOnly>
    <Teleport to="body">
      <TransitionGroup
          name="toast"
          tag="div"
          class="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 items-end pointer-events-none"
      >
        <div
            v-for="toast in toasts"
            :key="toast.id"
            :class="[
              'border px-5 py-3.5 rounded-lg shadow-lg font-medium text-sm flex items-center gap-3 pointer-events-auto min-w-[250px]',
              toast.type === 'orange'
                ? 'bg-orange-50 border-orange-200 text-orange-700'
                : 'bg-green-50 border-green-200 text-green-700'
            ]"
        >
          <!-- Agar orange (xato) bo'lsa ogohlantirish ikonkasi, aks holda yashil galochka -->
          <svg v-if="toast.type === 'orange'" class="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
          <svg v-else class="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>

          {{ toast.text }}
        </div>
      </TransitionGroup>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
const { toasts } = useToast()
</script>

<style scoped>
.toast-move,
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}
.toast-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.toast-leave-active {
  position: absolute;
}
</style>