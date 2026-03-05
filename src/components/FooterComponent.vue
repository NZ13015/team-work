<script setup>
const copyright =
  "© 2026 My Website"

const contact =
  "Email: hervenziza083@gmail.com"
</script>

<template class="body">
  <footer class="footer">
    <p>{{ copyright }}</p>
    <p>{{ contact }}</p>
  </footer>
</template>

<style scoped>
.footer{
  text-align: center;
  margin-top: 50%;
  width: 100%;
  height: 100px;
  background-color: black;
  color: white;
}

</style>
