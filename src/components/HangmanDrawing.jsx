const HEAD = (
    <div
        style={{
            width: "50px",
            height: "50px",
            borderRadius: "100%",
            border: "4px solid #F59E0B", 
            position: "absolute",
            top: "50px",
            right: "-20px",
        }}
    />
)

const BODY = (
    <div
        style={{
            width: "4px",
            height: "100px",
            background: "#F59E0B",
            position: "absolute",
            top: "100px",
            right: "0",
        }}
    />
)

const RIGHT_ARM = (
    <div
        style={{
            width: "60px",
            height: "4px",
            background: "#F59E0B",
            position: "absolute",
            top: "120px",
            right: "-60px",
            rotate: "-30deg",
            transformOrigin: "left bottom",
        }}
    />
)

const LEFT_ARM = (
    <div
        style={{
            width: "60px",
            height: "4px",
            background: "#F59E0B",
            position: "absolute",
            top: "120px",
            right: "4px",
            rotate: "30deg",
            transformOrigin: "right bottom",
        }}
    />
)

const RIGHT_LEG = (
    <div
        style={{
            width: "60px",
            height: "4px",
            background: "#F59E0B",
            position: "absolute",
            top: "190px",
            right: "-50px",
            rotate: "60deg",
            transformOrigin: "left bottom",
        }}
    />
)

const LEFT_LEG = (
    <div
        style={{
            width: "60px",
            height: "4px",
            background: "#F59E0B",
            position: "absolute",
            top: "190px",
            right: "0",
            rotate: "-60deg",
            transformOrigin: "right bottom",
        }}
    />
)

const BODY_PARTS = [HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG]

export function HangmanDrawing({ numberOfGuesses }) {
    return (
        <div style={{
            position: "relative",
            width: "200px",
            height: "300px",
            margin: "0 auto",
            transform: "scale(0.8)", 
            transformOrigin: "top center",
            marginBottom: "-4rem"
        }}>
            {BODY_PARTS.slice(0, numberOfGuesses)}
            <div
                style={{
                    height: "50px",
                    width: "4px",
                    background: "white",
                    position: "absolute",
                    top: 0,
                    right: 0,
                }}
            />
            <div
                style={{
                    height: "4px",
                    width: "120px",
                    background: "white",
                    marginLeft: "80px",
                }}
            />
            <div
                style={{
                    height: "300px",
                    width: "4px",
                    background: "white",
                    marginLeft: "80px",
                }}
            />
            <div style={{ height: "4px", width: "160px", background: "white" }} />
        </div>
    )
}
