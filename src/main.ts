import './style.css'
import Snake from './snake'

const WIDTH: number = 800
const HEIGHT: number = 800
const BLOCK_SIZE: number = 40

let canvas: HTMLCanvasElement | null
let context: CanvasRenderingContext2D | null

let snake = new Snake(BLOCK_SIZE)

let frames = 0

const init = () => {
  // Initialize game
  canvas = document.querySelector<HTMLCanvasElement>("canvas")
  if(canvas?.getContext){
    context = canvas.getContext("2d")
    canvas.width = WIDTH
    canvas.height = HEIGHT
  } else {
    alert("Game Error: Cannot initialize correctly")
  }

  // Set controls
  document.addEventListener('keypress', keypressConfiguration)
  const arrows: NodeListOf<HTMLElement> = document.querySelectorAll('.arrow')
  for (let arrow of arrows) {
    arrow.addEventListener("click", () => {
      setSnakeDirection(arrow.dataset.key || "")
    })
  }

  // Init animations
  window.requestAnimationFrame(gameLoop)
}

const keypressConfiguration = (event: KeyboardEvent) => {
  const keyName: string = event.key
  setSnakeDirection(keyName)
}

const setSnakeDirection = (key: string) => {
  if(key.toUpperCase() === 'W'){
    snake.direction = 'U'
  } else if(key.toUpperCase() === 'S'){
    snake.direction = 'D'
  } else if(key.toUpperCase() === 'A'){
    snake.direction = 'L'
  } else if(key.toUpperCase() === 'D'){
    snake.direction = 'R'
  }
}

const gameLoop = () => {
  // Add a frame
  frames++
  draw()

  //Move on 45
  if(frames === 30){
    frames = 0

    snake.move(WIDTH, HEIGHT)
  }
  

  // Reload
  window.requestAnimationFrame(gameLoop)
}

const draw = () => {
  if (!context) return

  // Clean Board
  context.fillStyle = "#5A6374"
  context.fillRect(0, 0, WIDTH, HEIGHT)
  
  // Draw elements
  snake.draw(context)
}

window.onload = init