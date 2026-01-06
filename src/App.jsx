
import { useCallback, useEffect, useState } from "react"
import { HangmanDrawing } from "./components/HangmanDrawing"
import { WordDisplay } from "./components/WordDisplay"
import { Keyboard } from "./components/Keyboard"
import { CA_TERMS } from "./data/words"

function App() {
  const [wordList, setWordList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [wordToGuess, setWordToGuess] = useState("")
  const [guessedLetters, setGuessedLetters] = useState([])

  // Fetch words from API
  useEffect(() => {
    const fetchWords = async () => {
      try {
        setIsLoading(true)
        const response = await fetch("https://api.datamuse.com/words?ml=accounting&max=100")
        if (!response.ok) throw new Error("API failed")

        const data = await response.json()
        // Filter for single words (no spaces), reasonable length, and uppercase them
        const validWords = data
          .map(item => item.word.toUpperCase())
          .filter(word => word.match(/^[A-Z]+$/) && word.length > 3)

        if (validWords.length === 0) throw new Error("No valid words found")

        setWordList(validWords)
        setWordToGuess(validWords[Math.floor(Math.random() * validWords.length)])
      } catch (error) {
        console.warn("Using fallback word list:", error)
        setWordList(CA_TERMS)
        setWordToGuess(CA_TERMS[Math.floor(Math.random() * CA_TERMS.length)])
      } finally {
        setIsLoading(false)
      }
    }

    fetchWords()
  }, [])

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )

  const isLoser = incorrectLetters.length >= 6
  const isWinner = wordToGuess && wordToGuess
    .split("")
    .every(letter => guessedLetters.includes(letter))

  const addGuessedLetter = useCallback(
    (letter) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return

      setGuessedLetters(current => [...current, letter])
    },
    [guessedLetters, isLoser, isWinner]
  )

  useEffect(() => {
    const handler = (e) => {
      const key = e.key
      if (!key.match(/^[a-z]$/i)) return

      e.preventDefault()
      addGuessedLetter(key.toUpperCase())
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [guessedLetters])


  const restartGame = () => {
    setGuessedLetters([])
    if (wordList.length > 0) {
      setWordToGuess(wordList[Math.floor(Math.random() * wordList.length)])
    }
  }

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", color: "var(--color-gold)", fontSize: "2rem" }}>
        Loading Terms...
      </div>
    )
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        height: "100%", 
        display: "flex",
        flexDirection: "column",
        gap: "1rem", 
        margin: "0 auto",
        alignItems: "center",
        justifyContent: "space-between", 
        paddingBottom: "1rem",
      }}
    >
      <h1>Hangman</h1>

      {isWinner && <div className="win-msg">Winner! - Refresh or Press New Game to try again</div>}
      {isLoser && (
        <>
          <div className="lose-msg">Nice Try - Refresh or Press New Game to try again</div>
          <div style={{ color: "var(--color-danger)", fontSize: "1.25rem", marginBottom: "0.5rem" }}>
            The word was: <span style={{ fontWeight: "bold" }}>{wordToGuess}</span>
          </div>
        </>
      )}

      {(isWinner || isLoser) && (
        <button
          className="btn"
          style={{
            width: "auto",
            padding: "0.5rem 1.5rem",
            fontSize: "0.875rem",
            height: "auto",
            aspectRatio: "auto"
          }}
          onClick={restartGame}
        >
          New Game
        </button>
      )}

      <HangmanDrawing numberOfGuesses={incorrectLetters.length} />

      <WordDisplay
        reveal={isLoser}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />

      {!isWinner && !isLoser && (
        <div style={{ alignSelf: "stretch", width: "100%", flexShrink: 1 }}>
          <Keyboard
            disabled={isWinner || isLoser}
            activeLetters={guessedLetters.filter(letter =>
              wordToGuess.includes(letter)
            )}
            inactiveLetters={incorrectLetters}
            addGuessedLetter={addGuessedLetter}
          />
        </div>
      )}
    </div>
  )
}

export default App
