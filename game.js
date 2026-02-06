// ===== GAME STATE =====
let currentPuzzle = [];
let solution = [];
let initialPuzzle = [];
let difficulty = 'easy';
let timerInterval = null;
let seconds = 0;
let timerStarted = false;
let hintsRemaining = 3;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Get difficulty from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    difficulty = urlParams.get('level') || 'easy';

    // Update difficulty badge
    const badge = document.getElementById('difficultyBadge');
    const levelNames = {
        'easy': 'Level 1',
        'medium': 'Level 2',
        'hard': 'Level 3'
    };
    badge.textContent = levelNames[difficulty] || 'Level 1';

    // Generate initial puzzle
    generateNewPuzzle();
    renderBoard();
});

// ===== SUDOKU GENERATION =====
function generateNewPuzzle() {
    // Generate a complete valid Sudoku solution
    solution = generateCompleteSudoku();

    // Clone the solution for the puzzle
    currentPuzzle = JSON.parse(JSON.stringify(solution));

    // Remove cells based on difficulty
    const cellsToRemove = getCellsToRemove(difficulty);
    removeCells(currentPuzzle, cellsToRemove);

    // Store initial state for reset
    initialPuzzle = JSON.parse(JSON.stringify(currentPuzzle));

    // Reset timer and hints
    resetTimer();
    hintsRemaining = 3;
    updateHintDisplay();
}

function generateCompleteSudoku() {
    const board = Array(9).fill(null).map(() => Array(9).fill(0));
    fillBoard(board);
    return board;
}

function fillBoard(board) {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                // Shuffle numbers for randomization
                shuffleArray(numbers);

                for (let num of numbers) {
                    if (isValidPlacement(board, row, col, num)) {
                        board[row][col] = num;

                        if (fillBoard(board)) {
                            return true;
                        }

                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function isValidPlacement(board, row, col, num) {
    // Check row
    for (let x = 0; x < 9; x++) {
        if (board[row][x] === num) return false;
    }

    // Check column
    for (let x = 0; x < 9; x++) {
        if (board[x][col] === num) return false;
    }

    // Check 3x3 box
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) return false;
        }
    }

    return true;
}

function getCellsToRemove(difficulty) {
    const difficulties = {
        easy: { min: 35, max: 40 },
        medium: { min: 41, max: 50 },
        hard: { min: 51, max: 60 }
    };

    const range = difficulties[difficulty];
    return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
}

function removeCells(board, count) {
    let removed = 0;

    while (removed < count) {
        const row = Math.floor(Math.random() * 9);
        const col = Math.floor(Math.random() * 9);

        if (board[row][col] !== 0) {
            board[row][col] = 0;
            removed++;
        }
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ===== BOARD RENDERING =====
function renderBoard() {
    const boardElement = document.getElementById('sudokuBoard');
    boardElement.innerHTML = '';

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const cell = document.createElement('div');
            cell.className = 'sudoku-cell';

            if (initialPuzzle[row][col] !== 0) {
                // Prefilled cell
                cell.classList.add('prefilled');
                cell.textContent = initialPuzzle[row][col];
            } else {
                // User input cell
                const input = document.createElement('input');
                input.type = 'text';
                input.maxLength = 1;
                input.dataset.row = row;
                input.dataset.col = col;

                if (currentPuzzle[row][col] !== 0) {
                    input.value = currentPuzzle[row][col];
                }

                input.addEventListener('input', handleInput);
                input.addEventListener('focus', startTimer);
                cell.appendChild(input);
            }

            boardElement.appendChild(cell);
        }
    }
}

// ===== INPUT HANDLING =====
function handleInput(event) {
    const input = event.target;
    const value = input.value;

    // Only allow numbers 1-9
    if (value && (!/^[1-9]$/.test(value))) {
        input.value = '';
        return;
    }

    const row = parseInt(input.dataset.row);
    const col = parseInt(input.dataset.col);

    currentPuzzle[row][col] = value ? parseInt(value) : 0;

    // Validate the input
    validateCell(input, row, col);
}

function validateCell(input, row, col) {
    const value = currentPuzzle[row][col];

    if (value === 0) {
        input.parentElement.classList.remove('invalid');
        return;
    }

    // Check for duplicates in row, column, or box
    if (hasDuplicate(row, col, value)) {
        input.parentElement.classList.add('invalid');
    } else {
        input.parentElement.classList.remove('invalid');
    }
}

function hasDuplicate(row, col, num) {
    // Check row
    let count = 0;
    for (let x = 0; x < 9; x++) {
        if (currentPuzzle[row][x] === num) count++;
    }
    if (count > 1) return true;

    // Check column
    count = 0;
    for (let x = 0; x < 9; x++) {
        if (currentPuzzle[x][col] === num) count++;
    }
    if (count > 1) return true;

    // Check 3x3 box
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    count = 0;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (currentPuzzle[startRow + i][startCol + j] === num) count++;
        }
    }
    if (count > 1) return true;

    return false;
}

// ===== TIMER =====
function startTimer() {
    if (!timerStarted) {
        timerStarted = true;
        const timerElement = document.getElementById('timer');
        timerElement.classList.add('running');

        timerInterval = setInterval(() => {
            seconds++;
            updateTimerDisplay();
        }, 1000);
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    seconds = 0;
    timerStarted = false;
    document.getElementById('timerDisplay').textContent = '00:00';
    document.getElementById('timer').classList.remove('running');
}

function pauseTimer() {
    clearInterval(timerInterval);
    document.getElementById('timer').classList.remove('running');
}

// ===== GAME CONTROLS =====
function checkSolution() {
    let hasErrors = false;
    let hasEmpty = false;
    const errors = [];

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (currentPuzzle[row][col] === 0) {
                hasEmpty = true;
            } else if (currentPuzzle[row][col] !== solution[row][col]) {
                hasErrors = true;
                errors.push({ row, col });
            }
        }
    }

    const hintMessage = document.getElementById('hintMessage');

    if (hasEmpty) {
        hintMessage.textContent = '💡 Keep going! Fill in all the empty cells.';
        hintMessage.className = 'hint-message info';
    } else if (hasErrors) {
        hintMessage.textContent = `❌ ${errors.length} cell${errors.length > 1 ? 's' : ''} ${errors.length > 1 ? 'are' : 'is'} incorrect. Try another number! Look for cells with red borders.`;
        hintMessage.className = 'hint-message error';

        // Highlight error cells
        errors.forEach(({ row, col }) => {
            const inputs = document.querySelectorAll('.sudoku-cell input');
            inputs.forEach(input => {
                if (parseInt(input.dataset.row) === row && parseInt(input.dataset.col) === col) {
                    input.parentElement.classList.add('invalid');
                }
            });
        });
    } else {
        hintMessage.textContent = '✅ All correct so far! Keep going!';
        hintMessage.className = 'hint-message success';
    }

    setTimeout(() => {
        hintMessage.textContent = '';
        hintMessage.className = 'hint-message';
    }, 5000);
}

function resetGame() {
    currentPuzzle = JSON.parse(JSON.stringify(initialPuzzle));
    renderBoard();

    const hintMessage = document.getElementById('hintMessage');
    hintMessage.textContent = '🔄 Game reset! Start fresh.';
    hintMessage.className = 'hint-message info';

    setTimeout(() => {
        hintMessage.textContent = '';
        hintMessage.className = 'hint-message';
    }, 3000);
}

function newGame() {
    generateNewPuzzle();
    renderBoard();

    const hintMessage = document.getElementById('hintMessage');
    hintMessage.textContent = '✨ New puzzle generated! Good luck!';
    hintMessage.className = 'hint-message success';

    setTimeout(() => {
        hintMessage.textContent = '';
        hintMessage.className = 'hint-message';
    }, 3000);
}

function showSolution() {
    document.getElementById('confirmModal').classList.add('active');
}

function confirmShowSolution() {
    pauseTimer();
    currentPuzzle = JSON.parse(JSON.stringify(solution));

    const boardElement = document.getElementById('sudokuBoard');
    boardElement.innerHTML = '';

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const cell = document.createElement('div');
            cell.className = 'sudoku-cell prefilled';
            cell.textContent = solution[row][col];
            boardElement.appendChild(cell);
        }
    }

    closeConfirmModal();

    const hintMessage = document.getElementById('hintMessage');
    hintMessage.textContent = '📖 Solution revealed! Click "New Game" to try another puzzle.';
    hintMessage.className = 'hint-message info';
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('active');
}

function checkCompleteSolution() {
    let isComplete = true;
    let isCorrect = true;

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (currentPuzzle[row][col] === 0) {
                isComplete = false;
            } else if (currentPuzzle[row][col] !== solution[row][col]) {
                isCorrect = false;
            }
        }
    }

    if (!isComplete) {
        const hintMessage = document.getElementById('hintMessage');
        hintMessage.textContent = '⚠️ Puzzle is not complete yet! Fill in all cells first.';
        hintMessage.className = 'hint-message error';

        setTimeout(() => {
            hintMessage.textContent = '';
            hintMessage.className = 'hint-message';
        }, 4000);
        return;
    }

    if (!isCorrect) {
        const hintMessage = document.getElementById('hintMessage');
        hintMessage.textContent = '❌ Some cells are incorrect! Use "Check Solution" for hints.';
        hintMessage.className = 'hint-message error';

        setTimeout(() => {
            hintMessage.textContent = '';
            hintMessage.className = 'hint-message';
        }, 4000);
        return;
    }

    // Success!
    pauseTimer();
    document.getElementById('finalTime').textContent = document.getElementById('timerDisplay').textContent;
    document.getElementById('successModal').classList.add('active');
}

// Close modal when clicking outside
document.addEventListener('click', (event) => {
    const successModal = document.getElementById('successModal');
    const confirmModal = document.getElementById('confirmModal');

    if (event.target === successModal) {
        successModal.classList.remove('active');
    }
    if (event.target === confirmModal) {
        confirmModal.classList.remove('active');
    }
});

// ===== HINT SYSTEM =====
function getHint() {
    if (hintsRemaining <= 0) {
        const hintMessage = document.getElementById('hintMessage');
        hintMessage.textContent = '❌ No hints remaining! You\'ve used all 3 hints.';
        hintMessage.className = 'hint-message error';

        setTimeout(() => {
            hintMessage.textContent = '';
            hintMessage.className = 'hint-message';
        }, 3000);
        return;
    }

    // Find all empty cells
    const emptyCells = [];
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (initialPuzzle[row][col] === 0 && currentPuzzle[row][col] === 0) {
                emptyCells.push({ row, col });
            }
        }
    }

    if (emptyCells.length === 0) {
        const hintMessage = document.getElementById('hintMessage');
        hintMessage.textContent = '✅ No empty cells left! Check your solution.';
        hintMessage.className = 'hint-message info';

        setTimeout(() => {
            hintMessage.textContent = '';
            hintMessage.className = 'hint-message';
        }, 3000);
        return;
    }

    // Pick a random empty cell
    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const { row, col } = randomCell;

    // Fill it with the correct answer
    currentPuzzle[row][col] = solution[row][col];

    // Update the display
    const inputs = document.querySelectorAll('.sudoku-cell input');
    inputs.forEach(input => {
        if (parseInt(input.dataset.row) === row && parseInt(input.dataset.col) === col) {
            input.value = solution[row][col];
            input.parentElement.classList.remove('invalid');
            input.parentElement.classList.add('hint-cell');

            // Add a glow animation
            setTimeout(() => {
                input.parentElement.classList.remove('hint-cell');
            }, 2000);
        }
    });

    // Decrease hints
    hintsRemaining--;
    updateHintDisplay();

    // Show message
    const hintMessage = document.getElementById('hintMessage');
    hintMessage.textContent = `💡 Hint used! ${hintsRemaining} hint${hintsRemaining !== 1 ? 's' : ''} remaining.`;
    hintMessage.className = 'hint-message success';

    setTimeout(() => {
        hintMessage.textContent = '';
        hintMessage.className = 'hint-message';
    }, 3000);
}

function updateHintDisplay() {
    const hintsDisplay = document.getElementById('hintsRemaining');
    const hintCounter = document.getElementById('hintCounter');
    const hintButton = document.getElementById('hintButton');

    hintsDisplay.textContent = hintsRemaining;

    if (hintsRemaining === 0) {
        hintCounter.classList.add('no-hints');
        hintButton.disabled = true;
    } else {
        hintCounter.classList.remove('no-hints');
        hintButton.disabled = false;
    }
}
