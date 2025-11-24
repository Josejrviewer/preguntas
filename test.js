let Preguntas={
    "Quién es el narrador de la serie?"                             :["A)El profesor","B)Tokio","C)Nairobi","B"],
    "Cual es el himno de la resistencia que cantan los atracadores?":["A)Resistiré","B)Guantanamera","Bella Ciao","C"],
    "Cual es el verdadero npmbre de 'El Profesos'?"                 :["Andréz de fonollosa","Sergio Marquina","Anibal Cortés","B"]
}

const form = document.getElementById('test');

Object.entries(Preguntas).forEach(([Pregunta,respuesta])=>{
        form.innerHTML+=`
            ${Pregunta}
            <label for="1" id="A">${respuesta[0]}</label>
            <input type="radio" value="A"  name="1">
           
            <label for="2" id="B">${respuesta[1]}</label>
            <input type="radio" value="B" id="2" name="1">
            
            <label for="3" id="C">${respuesta[2]}</label>
            <input type="radio" value="C" id="3" name="1">
            `;
});
form.innerHTML+=` <button type="submit">Siginete</button>`;

let respondido=[];


form.addEventListener('submit', function(event) {
  event.preventDefault();

  const formData = new FormData(form);

  const opcion = formData.get('A');
  
  console.log(opcion);
  

});

A.innerHTML="cuando ";
//B.innerHTML="cuando";
//C.innerHTML="cuando";