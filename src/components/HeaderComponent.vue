<script setup>
const websiteName = "THE ONES"

const navLinks = [
  "Home",
  "About",
  "Services",
  "Contact"
]
</script>

<template>

  <header class="header">t
      <div class="cycle">
        <div id="cycle"></div>
      </div>
    <h1>{{ websiteName }}</h1>

    <nav class="mynav">
      <div class="header">
    <router-link to="/" id="header">Home </router-link>
    <router-link to="/product"id="header">Product</router-link>
    <router-link to="/login"id="header">login</router-link>
    <router-view />
    </div>
</nav>

  </header>
</template>

<style scoped>
.header{
  display: flex;
  width:100%;
  height: 15%;
  background-color: black;
  color: white;

  justify-content: space-between;
  position: sticky;
  top: 10px;
  border-radius: 10px;
}
.mynav {
  color: black;
  font-size: 20px;
  
}
#header{
  text-decoration: none;
  color: white;
  margin-right: 20px;
  margin-top: 30px;
}
.cycle{
  width: 30px;
  height: 30px;
  background-color: black;
  border-radius: 100px;
  border: 5px solid white;
    margin-left:17px;
    margin-top: 17px;
}
#cycle{
    width: 10px;
  height: 10px;
  background-color:white;
  border-radius: 100px;
  padding: 4px;
  margin-top: 4px;
}
h1{
  margin-right: auto;
}

</style>
