# I-AM-SORRY

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>A Little Something</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background: #e9e5d8;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: Georgia, serif;
    padding: 20px;
    color: #394633;
}

.container {
    width: 100%;
    max-width: 440px;
    background: #f8f5eb;
    padding: 40px 28px;
    border: 1px solid #c9c4ae;
    border-radius: 5px;
    text-align: center;
    box-shadow: 0 15px 45px #55513b20;
}

.small {
    font-size: 12px;
    letter-spacing: 3px;
    color: #899078;
    text-transform: uppercase;
}

h1 {
    font-size: 35px;
    font-weight: normal;
    margin: 25px 0 12px;
}

.subtitle {
    color: #898674;
    font-size: 15px;
    font-style: italic;
}

.flower {
    font-size: 30px;
    margin: 25px 0;
}

button {
    background: #58684e;
    color: #fffdf5;
    border: none;
    padding: 14px 30px;
    font-family: Georgia, serif;
    font-size: 15px;
    cursor: pointer;
    border-radius: 3px;
    transition: 0.3s;
}

button:hover {
    background: #394633;
    transform: translateY(-2px);
}

.letter {
    display: none;
    text-align: left;
    margin-top: 30px;
    padding: 24px 18px;
    background: #fffdf7;
    border: 1px solid #e5dfce;
    animation: appear 0.8s ease;
}

.letter h2 {
    text-align: center;
    font-weight: normal;
    margin-bottom: 20px;
    font-size: 25px;
}

.letter p {
    line-height: 1.9;
    font-size: 15px;
    color: #5d6251;
    margin-bottom: 14px;
}

.closing {
    text-align: center;
    font-style: italic;
    margin-top: 20px;
}

.footer {
    font-size: 12px;
    color: #a49b83;
    margin-top: 30px;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(12px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
</head>

<body>

<div class="container">

    <div class="small">A little note for you</div>

    <h1>Hey, you!</h1>

    <p class="subtitle">
        Just a little thing I wanted to say...
    </p>

    <div class="flower">❀</div>

    <button onclick="openLetter()" id="openBtn">
        Open this ♡
    </button>

    <div class="letter" id="letter">

        <h2>I'm sorry ♡</h2>

        <p>
            About that "butki bolu fir?" thing...
        </p>

        <p>
            I don't know if it sounded bad or if you
            felt a little offended, but just in case,
            I'm sorry.
        </p>

        <p>
            I genuinely didn't mean to make you feel
            bad. It was just something I said casually.
        </p>

        <p>
            Anyway, just wanted to make sure we're good. :)
        </p>

        <div class="closing">
            That's all. Take care!
        </div>

    </div>

    <div class="footer">
        Made with a little thought ♡
    </div>

</div>

<script>
function openLetter() {
    document.getElementById("letter").style.display = "block";
    document.getElementById("openBtn").style.display = "none";
}
</script>

</body>
</html>
