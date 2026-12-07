class FallingTileController extends Component{
    time = 0
    falling = false

    update(){
        if(this.falling){
            this.time += 1
            if(this.time > 40){
                this.gameObject.transform.position.y = this.gameObject.transform.position.y + (this.time - 40)
            }
        }

        if(this.gameObject.transform.position.y > 0){
            this.gameObject.destroy()
        }
    }

    onCollisionStay(other, minimumTransformVector){
        this.falling = true
    }

}
