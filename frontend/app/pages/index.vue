<template>
  <DealsContent />
</template>

<script setup>

  definePageMeta({
    middleware: 'auth'
  })

  import DealsContent from "@/components/dealsContent.vue";

</script>