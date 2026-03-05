<script setup>

const myProps = defineProps({
    land : {type : String},
    money : {type : Number},
    house : {type : String},
    gender : {type : String}
})


</script>

<template>
<ol>
    <li>Land :{{ land }}</li>
    <li>Money :{{ money }}</li>
    <li>House :{{ house }}</li>
    <li>Gender :{{ gender }}</li>
</ol>



</template>

<style scoped></style>