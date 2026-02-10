const PI = 3.1415;
const G = 6.6743 * 10**(-11);

function calculateTime () {
    let radius = parseFloat(document.getElementById("input-radius").value);
    let mass = parseFloat(document.getElementById("input-mass").value);

    let time = Math.sqrt((4*(PI**2)*(radius**3)) / (G*mass));

    let output = `It would take ${time} for a celestial body to orbit around a bigger celestial body.`;
    document.getElementById("result-time").innerText = output;
}