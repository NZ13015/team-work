<script setup>
import { reactive } from "vue";

let data = reactive({
    studentId: 101,
    studentName :'nziza',
    studentAge : '30',
    studentGender : 'male',
    didStudentPass : true,
    count : 0
})
</script>
<template>

<ol>
    <h2>List of my databse data</h2>
        <li>Student Id: {{ data.studentId }}</li>
        <li>Student Name: {{ data.studentName }}</li>
        <li>Student Age: {{ data.studentAge }}</li>
        <li>Student Gender: {{ data.studentGender }}</li>
        <li>Student Progress: {{ data.didStudentPass ? 'Pass' : 'Fail'}}</li>
        <li>Student Count{{ data.count }}</li>
  
</ol>
<button @click="data.count++">Increment</button>
<button @click="data.count--">Decrement</button>
<button @click="data.count=0">Reset</button>

</template>
<style scoped></style>