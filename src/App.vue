<script setup>
import { ref } from 'vue';
import Child from './components/components/Child.vue';
import MainComponent from './components/MainComponent.vue';


const formData = ref({
  name: '',
  email: '',
  age: ''
})

const submitForm = (e) => {
  e.preventDefault();
  console.log('Form Submitted:',formData.value);
};


</script>

<template>
<form >
  <h2>Form Before Playing</h2>
<div>
  
    <input v-model ="formData.email" type="email" placeholder="Enter Email" required>
  </div>
<div>
  <input v-model = "formData.name" type="text" placeholder="Enter Name" required>
</div>
<div>
  <input v-model="formData.age" type="text" placeholder="Enter age" required>
</div>
<button type="submit">Submit</button>
</form>

<div v-if = "formData.name || formData.email">
  <h2>Form data submitted:</h2>

<div>
<p><strong>Name:</strong>{{ formData.name }}</p>
<p><strong>Email:</strong>{{ formData.email }}</p>
<p><strong>Age:</strong>{{ formData.age }}</p>
</div>
</div>
<Child/>
<MainComponent/>

</template>

<style scoped>

button{
  background-color: black;
  color: white;
  transition: 0.4s ease;
  margin-left: 150px;
}
button:hover{
transform: scale(1.1);
  background-color: rgb(255, 255, 255);
  outline: none;
  color: rgb(0, 0, 0);
}
form{
  width: 400px;
  height: 300px;
  background-color: black;
  color: white;
  border-radius: 10px;
}
form h2{
  text-align: center;
  font-size: 30px;
}
form input{
  width:300px ;
}

</style>
