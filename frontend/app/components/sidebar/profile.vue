<!-- components/SidebarProfile.vue -->
<template>
  <div class="w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0">
    <div class="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar">
      <NuxtLink to="/profile" class="whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Профиль
      </NuxtLink>
      <NuxtLink to="/users" v-if="hasAccess('/users')" class="whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300" active-class="!bg-[#1A3458] !text-white !border-transparent">
        Пользователи
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>

import {useAccess} from "../../composables/useAccess.js";

const { hasAccess } = useAccess()

</script>