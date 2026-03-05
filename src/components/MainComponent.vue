<template>
  <div class="game">
    <h1>🎮 Number Guessing Game</h1>
    <p>I am thinking of a number between <b>1 and 10</b></p>

    <input 
      type="number" 
      v-model="guess" 
      placeholder="Enter your guess"
    />

    <button @click="checkGuess">Guess</button>
    <button @click="resetGame">Restart</button>

    <p class="message">{{ message }}</p>
    <p>Attempts: {{ attempts }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      randomNumber: Math.floor(Math.random() * 10) + 1,
      guess: "",
      message: "",
      attempts: 0
    }
  },

  methods: {
    checkGuess() {
      this.attempts++

      if (Number(this.guess) === this.randomNumber) {
        this.message = "🎉 Correct! You guessed the number!"
      } else if (Number(this.guess) > this.randomNumber) {
        this.message = "📉 Too high! Try again."
      } else {
        this.message = "📈 Too low! Try again."
      }

      this.guess = ""
    },

    resetGame() {
      this.randomNumber = Math.floor(Math.random() * 10) + 1
      this.guess = ""
      this.message = ""
      this.attempts = 0
    }
  }
}
</script>

<style>
.game{
  text-align:center;
  font-family:Arial;
  padding:40px;
}

input{
  padding:10px;
  margin:10px;
  font-size:16px;
}

button{
  padding:10px 15px;
  margin:5px;
  border:none;
  background:#42b883;
  color:white;
  font-size:16px;
  border-radius:5px;
  cursor:pointer;
}

button:hover{
  background:#2f9e6f;
}

.message{
  font-size:18px;
  margin-top:15px;
  font-weight:bold;
}
</style>