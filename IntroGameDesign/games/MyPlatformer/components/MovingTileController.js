class MovingTileController extends Component{
    wierdFrameFreezePleaseWork = false
    thisFrameFreeze = false
    distance = 100
    direction = 1
    startPositionX;

    start(){
        this.startPositionX = this.transform.position.clone().x
    }

    update(){
        this.wierdFrameFreezePleaseWork = this.thisFrameFreeze
        this.thisFrameFreeze = false
        if(this.thisFrameFreeze == this.wierdFrameFreezePleaseWork){
            this.gameObject.getComponent(Polygon).fillStyle = "green"
            this.transform.position.x += this.direction * 5
            
            if(this.transform.position.x >= (this.startPositionX + 500) || this.transform.position <= (this.startPositionX - 15)){
                this.direction = -1 * this.direction
            }
        }

    }
    
    onCollisionStay(other, minimumTransformVector){
        this.gameObject.getComponent(Polygon).fillStyle = "red"
        this.thisFrameFreeze = true
    }
}
