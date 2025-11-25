// Game State
const gameState = {
    team1: {
      currentScore: 0,
      sets: [0, 0, 0],
      setsWon: 0,
      name: "Equipe 1",
    },
    team2: {
      currentScore: 0,
      sets: [0, 0, 0],
      setsWon: 0,
      name: "Equipe 2",
    },
    currentSet: 1,
    gameOver: false,
  }
  
  let lastState = null
  
  // DOM Elements
  const team1ScoreEl = document.getElementById("team1Score")
  const team2ScoreEl = document.getElementById("team2Score")
  const team1NameEl = document.getElementById("team1Name")
  const team2NameEl = document.getElementById("team2Name")
  const team1NameInput = document.getElementById("team1NameInput")
  const team2NameInput = document.getElementById("team2NameInput")
  const team1AddBtn = document.getElementById("team1AddBtn")
  const team2AddBtn = document.getElementById("team2AddBtn")
  const team1UndoBtn = document.getElementById("team1UndoBtn")
  const team2UndoBtn = document.getElementById("team2UndoBtn")
  const resetBtn = document.getElementById("resetBtn")
  const gameStatusText = document.getElementById("gameStatusText")
  
  // Initialize event listeners
  function init() {
    team1AddBtn.addEventListener("click", () => addPoint(1))
    team2AddBtn.addEventListener("click", () => addPoint(2))
    team1UndoBtn.addEventListener("click", removePoint)
    team2UndoBtn.addEventListener("click", removePoint)
    resetBtn.addEventListener("click", resetGame)
  
    // Team name editing
    team1NameEl.addEventListener("click", () => editTeamName(1))
    team2NameEl.addEventListener("click", () => editTeamName(2))
    team1NameInput.addEventListener("blur", () => saveTeamName(1))
    team2NameInput.addEventListener("blur", () => saveTeamName(2))
    team1NameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveTeamName(1)
    })
    team2NameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveTeamName(2)
    })
  
    updateUI()
  }
  
  // Add point to team
  function addPoint(team) {
    if (gameState.gameOver) return
  
    // Save last state for undo
    lastState = JSON.parse(JSON.stringify(gameState))
  
    gameState[`team${team}`].currentScore++
    checkSetWinner()
    updateUI()
  }
  
  // Remove last point
  function removePoint() {
    if (!lastState) return
  
    gameState.team1.currentScore = lastState.team1.currentScore
    gameState.team2.currentScore = lastState.team2.currentScore
    gameState.currentSet = lastState.currentSet
    gameState.gameOver = lastState.gameOver
    gameState.team1.sets = [...lastState.team1.sets]
    gameState.team2.sets = [...lastState.team2.sets]
    gameState.team1.setsWon = lastState.team1.setsWon
    gameState.team2.setsWon = lastState.team2.setsWon
  
    lastState = null
    updateUI()
  }
  
  // Check if set has a winner
  function checkSetWinner() {
    const team1Score = gameState.team1.currentScore
    const team2Score = gameState.team2.currentScore
    const currentSet = gameState.currentSet
  
    const maxPoints = currentSet <= 2 ? 25 : 15
    const minDifference = 2
  
    if (team1Score >= maxPoints && team1Score - team2Score >= minDifference) {
      winSet(1)
    } else if (team2Score >= maxPoints && team2Score - team1Score >= minDifference) {
      winSet(2)
    }
  }
  
  // Handle set win
  function winSet(team) {
    const currentSetIndex = gameState.currentSet - 1
    gameState.team1.sets[currentSetIndex] = gameState.team1.currentScore
    gameState.team2.sets[currentSetIndex] = gameState.team2.currentScore
  
    gameState[`team${team}`].setsWon++
  
    if (gameState[`team${team}`].setsWon === 2) {
      gameState.gameOver = true
    } else {
      gameState.currentSet++
      gameState.team1.currentScore = 0
      gameState.team2.currentScore = 0
    }
  }
  
  // Reset game
  function resetGame() {
    gameState.team1 = {
      currentScore: 0,
      sets: [0, 0, 0],
      setsWon: 0,
      name: gameState.team1.name,
    }
    gameState.team2 = {
      currentScore: 0,
      sets: [0, 0, 0],
      setsWon: 0,
      name: gameState.team2.name,
    }
    gameState.currentSet = 1
    gameState.gameOver = false
    lastState = null
  
    updateUI()
  }
  
  // Edit team name
  function editTeamName(team) {
    const nameEl = document.getElementById(`team${team}Name`)
    const inputEl = document.getElementById(`team${team}NameInput`)
  
    nameEl.classList.add("hidden")
    inputEl.classList.remove("hidden")
    inputEl.focus()
    inputEl.select()
  }
  
  // Save team name
  function saveTeamName(team) {
    const nameEl = document.getElementById(`team${team}Name`)
    const inputEl = document.getElementById(`team${team}NameInput`)
    const newName = inputEl.value.trim() || `Equipe ${team}`
  
    gameState[`team${team}`].name = newName
    nameEl.textContent = newName
    inputEl.value = newName
  
    nameEl.classList.remove("hidden")
    inputEl.classList.add("hidden")
  
    updateUI()
  }
  
  // Update UI
  function updateUI() {
    // Update scores
    team1ScoreEl.textContent = gameState.team1.currentScore
    team2ScoreEl.textContent = gameState.team2.currentScore
  
    // Update sets
    for (let i = 0; i < 3; i++) {
      document.getElementById(`team1Set${i}`).textContent = gameState.team1.sets[i]
      document.getElementById(`team2Set${i}`).textContent = gameState.team2.sets[i]
    }
  
    // Update sets won
    document.getElementById("team1SetsWon").textContent = gameState.team1.setsWon
    document.getElementById("team2SetsWon").textContent = gameState.team2.setsWon
  
    // Disable/enable add buttons
    team1AddBtn.disabled = gameState.gameOver
    team2AddBtn.disabled = gameState.gameOver
  
    // Update game status
    updateGameStatus()
  }
  
  // Update game status text
  function updateGameStatus() {
    const statusEl = gameStatusText
  
    if (gameState.gameOver) {
      const winner = gameState.team1.setsWon === 2 ? gameState.team1 : gameState.team2
      const isTeam1Winner = gameState.team1.setsWon === 2
  
      statusEl.textContent = `🏆 ${winner.name} VENCEU O JOGO! 🏆`
      statusEl.classList.remove("winner-blue", "winner-red")
      statusEl.classList.add(isTeam1Winner ? "winner-blue" : "winner-red")
    } else {
      const maxPoints = gameState.currentSet <= 2 ? 25 : 15
      const setInfo = gameState.currentSet === 3 ? "Desempate (Set 3)" : `Set ${gameState.currentSet}`
      statusEl.textContent = `${setInfo} em andamento... (até ${maxPoints} pontos)`
      statusEl.classList.remove("winner-blue", "winner-red")
    }
  }
  
  // Initialize when DOM is loaded
  document.addEventListener("DOMContentLoaded", init)
  