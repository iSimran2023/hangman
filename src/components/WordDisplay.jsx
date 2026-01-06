export function WordDisplay({ guessedLetters, wordToGuess, reveal = false }) {
    return (
        <div
            style={{
                display: "flex",
                gap: ".25em",
                fontSize: "2.5rem", 
                fontWeight: "bold",
                textTransform: "uppercase",
                fontFamily: "'Courier New', Courier, monospace", 
                color: "#E5E7EB",
                justifyContent: "center",
                flexWrap: "wrap",
            }}
        >
            {wordToGuess.split("").map((letter, index) => (
                <span style={{ borderBottom: ".1em solid white", minWidth: "50px" }} key={index}>
                    <span
                        style={{
                            visibility: guessedLetters.includes(letter) || reveal ? "visible" : "hidden",
                            color: !guessedLetters.includes(letter) && reveal ? "#EF4444" : "#F59E0B", 
                        }}
                    >
                        {letter}
                    </span>
                </span>
            ))}
        </div>
    )
}
