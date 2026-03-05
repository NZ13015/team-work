<script setup></script>
<template>
<nav class="mynav">
    <a href="/">Home</a>
    <a href="/product">Product</a>
    <a href="/shop">Shop</a>
    <a href="/login">login</a>
</nav>
</template>
<style scoped>
.mynav{
            display: flex;
            flex-direction: row;
            gap: 1rem;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            height: 60px;
            padding: 20px;
            background-color: green;
        }

</style>