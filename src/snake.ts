interface chunk {
    x: number,
    y: number,
}

class Snake {
    private _chunks: chunk[]
    private _color: string
    private _thickness: number
    private _direction: string = "R" // U=Up D=Down L=Left R=Right

    constructor(chunk_size: number, chunk_color: string = "#00FF00"){
        this._chunks = [
            {x: chunk_size*3, y: 0},
            {x: chunk_size*2, y: 0},
            {x: chunk_size, y: 0},
            {x: 0, y: 0}
        ]
        this._thickness = chunk_size
        this._color = chunk_color
    }

    public set direction(direction: string) {
        if (direction === 'U' && this._direction !== 'D'){
            this._direction = direction
        } else if (direction === 'D' && this._direction !== 'U'){
            this._direction = direction
        } else if (direction === 'L' && this._direction !== 'R'){
            this._direction = direction
        } else if (direction === 'R' && this._direction !== 'L'){
            this._direction = direction
        }
    }

    public move(limitX: number, limitY: number){
        // Move all the body, except head
        for (let i: number = this._chunks.length - 1; i > 0; i--){
            this._chunks[i].x = this._chunks[i-1].x
            this._chunks[i].y = this._chunks[i-1].y
        }

        // Move head checking limits
        if(this._direction === 'R') {
            this._chunks[0].x = this._chunks[0].x + this._thickness
            if(this._chunks[0].x >= limitX) {
                this._chunks[0].x = 0
            }
        } else if(this._direction === 'L') {
            this._chunks[0].x = this._chunks[0].x - this._thickness
            if(this._chunks[0].x < 0) {
                this._chunks[0].x = limitX - this._thickness
            }
        } else if(this._direction === 'U') {
            this._chunks[0].y = this._chunks[0].y - this._thickness
            if(this._chunks[0].y < 0) {
                this._chunks[0].y = limitY - this._thickness
            }
        } else if(this._direction === 'D') {
            this._chunks[0].y = this._chunks[0].y + this._thickness
            if(this._chunks[0].y >= limitY) {
                this._chunks[0].y = 0
            }
        }
    }

    public draw(context: CanvasRenderingContext2D){
        context.fillStyle = this._color
        for(let i: number = 0; i < this._chunks.length; i++){
            context.fillRect(this._chunks[i].x, this._chunks[i].y, this._thickness, this._thickness)
        }
    }
}

export default Snake