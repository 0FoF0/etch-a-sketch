let color_RGB = [];

const form = document.createElement("form");

const radio_erase = document.createElement("input");
radio_erase.type = "radio";
radio_erase.id = "Erase";
radio_erase.name = "choice";

const radio_erase_label = document.createElement("label");
radio_erase_label.textContent = "Erase";
radio_erase_label.htmlFor = "Erase";

const radio_draw_black = document.createElement("input");
radio_draw_black.type = "radio";
radio_draw_black.name = "choice";
radio_draw_black.id = "draw_black";

const radio_draw_label = document.createElement("label");
radio_draw_label.textContent = "Draw black color";
radio_draw_label.htmlFor = "draw_black";

const Draw_random_colors = document.createElement("input");
Draw_random_colors.type = "radio";
Draw_random_colors.id = "Random_colors";
Draw_random_colors.name = "choice";

const Draw_random_colors_label = document.createElement("label");
Draw_random_colors_label.textContent = "Random colors";
Draw_random_colors_label.htmlFor = "Random_colors";

const progressive_darkening_effect = document.createElement("input");
progressive_darkening_effect.type = "radio";
progressive_darkening_effect.id = "progressive_darkening_effect";
progressive_darkening_effect.name = "choice";

const progressive_darkening_effect_label = document.createElement("label");
progressive_darkening_effect_label.textContent = "Progressive Darkening Effect";
progressive_darkening_effect_label.htmlFor = "progressive_darkening_effect";


const Input_number = document.createElement("input");
Input_number.type = "Number";
Input_number.id = "grid_change";
Input_number.value = 16;            
Input_number.min=1;
Input_number.max=100;
Input_number.step = 1;   
Input_number.placeholder= '16'





function Random_Number() {
  return Math.floor(Math.random() * 256);
}

function Drawing(event) {


  if (!event.target.classList.contains(`grid_square`)) return;
  if (event.type===`mousedown`&&event.button!==0) return;
  if (event.type===`mousedown`) event.preventDefault(); 


  let current = Number(event.target.style.opacity); // 0

  if (radio_erase.checked) {
    event.target.style.backgroundColor = `transparent`; 
    event.target.style.opacity='';
  }

  if (radio_draw_black.checked) {
    event.target.style.backgroundColor = "black";
    event.target.style.opacity=1;

  }

  if (Draw_random_colors.checked) {
    color_RGB = [Random_Number(), Random_Number(), Random_Number()];
    event.target.style.backgroundColor = `
    rgb(${color_RGB[0]},${color_RGB[1]},${color_RGB[2]})
    `;
    event.target.style.opacity=1;

  }

  if (progressive_darkening_effect.checked) {
    if (current <1) {
      event.target.style.backgroundColor="black";
      event.target.style.opacity = current + 0.1;
    }

  }


}


const grid_16x16_box = document.createElement("div");
grid_16x16_box.id = "grid";



function build_grid(n){

  grid_16x16_box.replaceChildren();
  const size = grid_16x16_box.clientWidth / n;

  
  for (let i = 0; i < n; i++) {
    let row_div = document.createElement("div");
    row_div.classList.add("row");
    grid_16x16_box.appendChild(row_div);

    for (let j = 0; j < n; j++) {
      let row_div_square = document.createElement("div");
      row_div_square.classList.add("grid_square");
      row_div.appendChild(row_div_square);
      row_div_square.style.width=size+'px';
      row_div_square.style.height=size+'px';
     }

    // row_div.style.width=size+'px';;
    // row_div.style.height=size+'px';;
  }

  
}

grid_16x16_box.addEventListener('mousedown',Drawing);
grid_16x16_box.addEventListener('mouseover',Drawing);

Input_number.addEventListener(`change`,()=>{
  build_grid(Input_number.valueAsNumber);
})

form.appendChild(radio_erase);
form.appendChild(radio_erase_label);

form.appendChild(radio_draw_black);
form.appendChild(radio_draw_label);

form.appendChild(Draw_random_colors);
form.appendChild(Draw_random_colors_label);

form.appendChild(progressive_darkening_effect);
form.appendChild(progressive_darkening_effect_label);

document.body.appendChild(form);
document.body.appendChild(grid_16x16_box);
radio_draw_black.checked = true;

document.body.appendChild(Input_number);

build_grid(16);
