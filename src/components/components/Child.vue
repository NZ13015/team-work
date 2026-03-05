<script setup>
import { ref } from 'vue';

//scripts for game setup
const options = ["rock","paper","scissors"]
const playChoice = ref("");
const computerChoice = ref("");
const result = ref("");

function playGame(choice){
        playChoice.value = choice;//player choice is the chice choose by useer and we passs it as parameter
        const randomNumber = Math.floor(Math.random() *3);// the lower limit is 1-3
        computerChoice.value = options[randomNumber];//the index if generated number is 1 then options [1] will be paper  and then that will be the value of computer choice

        //check
        if(playChoice.value===computerChoice.value){
                result.value = "🤜🤛";
        }


        else if( 
        (playChoice.value==="rock" && computerChoice.value ==="scissors")||
          (playChoice.value==="paper" && computerChoice.value ==="rock")||
          (playChoice.value==="scissors" && computerChoice.value ==="paper")
     ) {
        result.value = "✅"
     } else{
        result.value = "❌🤣"
     }  
 }

</script>

<template>
<div class="ourGame">
        <h2>Rock-Paper-scissors Game</h2>
        <div class="button">
                <button @click="playGame('rock')">Rock👊</button>
                <button  @click="playGame('paper')">Paper✋</button> 
                <button  @click="playGame('scissors')">Scissors✌</button>
        </div>
        <div>
                <h2>Result is {{ result }}</h2>
                <p>Player choice: {{ playChoice }}</p>
                <p>Computer Choice: {{ computerChoice }}</p>
        </div>
</div>



</template>


<style scoped>
.ourGame{
        text-align: center;
        margin-top: 40px;
}
button{
        margin: 10px;
        padding: 10px 20px;
        font-size: 16px;
        cursor: pointer;
}
</style>