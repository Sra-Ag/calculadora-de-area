function mostrarCampos() {
  const figura = document.getElementById("figura").value;
  const campos = document.getElementById("campos");
  campos.innerHTML = ""; // limpar

  let html = "";

  switch(figura) {
    case "quadrado":
      html += '<label>Lado:</label><input type="number" id="lado">';
      break;

    case "retangulo":
      html += '<label>Base:</label><input type="number" id="base">';
      html += '<label>Altura:</label><input type="number" id="altura">';
      break;

    case "paralelogramo":
      html += '<label>Base:</label><input type="number" id="base">';
      html += '<label>Altura:</label><input type="number" id="altura">';
      break;

    case "trapezio":
      html += '<label>Base maior:</label><input type="number" id="baseMaior">';
      html += '<label>Base menor:</label><input type="number" id="baseMenor">';
      html += '<label>Altura:</label><input type="number" id="altura">';
      break;

    case "losango":
      html += '<label>Diagonal maior:</label><input type="number" id="dMaior">';
      html += '<label>Diagonal menor:</label><input type="number" id="dMenor">';
      break;

    case "triangulo":
      html += '<label>Base:</label><input type="number" id="base">';
      html += '<label>Altura:</label><input type="number" id="altura">';
      break;

    case "equilatero":
      html += '<label>Lado:</label><input type="number" id="lado">';
      break;

    case "circulo":
      html += '<label>Raio:</label><input type="number" id="raio">';
      break;

    case "coroa":
      html += '<label>Raio maior:</label><input type="number" id="raioMaior">';
      html += '<label>Raio menor:</label><input type="number" id="raioMenor">';
      break;

    case "setor":
      html += '<label>Raio:</label><input type="number" id="raio">';
      html += '<label>Ângulo (em graus):</label><input type="number" id="angulo">';
      break;
  }

  campos.innerHTML = html;
}

function calcular() {
  const figura = document.getElementById("figura").value;
  let area = 0;

  switch(figura) {
    case "quadrado":
      let lado = parseFloat(document.getElementById("lado").value);
      area = lado * lado;
      break;

    case "retangulo":
    case "paralelogramo":
    case "triangulo":
      let base = parseFloat(document.getElementById("base").value);
      let altura = parseFloat(document.getElementById("altura").value);
      if(figura === "triangulo") {
        area = (base * altura) / 2;
      } else {
        area = base * altura;
      }
      break;

    case "trapezio":
      let B = parseFloat(document.getElementById("baseMaior").value);
      let b = parseFloat(document.getElementById("baseMenor").value);
      let h = parseFloat(document.getElementById("altura").value);
      area = ((B + b) * h) / 2;
      break;

    case "losango":
      let d1 = parseFloat(document.getElementById("dMaior").value);
      let d2 = parseFloat(document.getElementById("dMenor").value);
      area = (d1 * d2) / 2;
      break;

    case "equilatero":
      let l = parseFloat(document.getElementById("lado").value);
      area = (Math.pow(l, 2) * Math.sqrt(3)) / 4;
      break;

    case "circulo":
      let r = parseFloat(document.getElementById("raio").value);
      area = Math.PI * Math.pow(r, 2);
      break;

    case "coroa":
      let R = parseFloat(document.getElementById("raioMaior").value);
      let rMenor = parseFloat(document.getElementById("raioMenor").value);
      area = Math.PI * (Math.pow(R, 2) - Math.pow(rMenor, 2));
      break;

    case "setor":
      let raio = parseFloat(document.getElementById("raio").value);
      let ang = parseFloat(document.getElementById("angulo").value);
      area = (ang / 360) * Math.PI * Math.pow(raio, 2);
      break;

    default:
      alert("Escolha uma figura!");
      return;
  }

  document.getElementById("resultado").innerText = "Área: " + area.toFixed(2);
}