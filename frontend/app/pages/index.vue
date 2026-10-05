<template>
  <UserForm :isProfile="true" />
</template>

<script setup>
  definePageMeta({
    middleware: 'auth'
  })
</script>