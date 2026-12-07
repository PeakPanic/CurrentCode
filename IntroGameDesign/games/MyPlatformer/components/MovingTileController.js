class MovingTileController extends Component{
    wierdFrameFreezePleaseWork = false
    thisFrameFreeze = false
    distance = 100

    update(){
        this.wierdFrameFreezePleaseWork = this.thisFrameFreeze
        this.thisFrameFreeze = false
        if(this.thisFrameFreeze == this.wierdFrameFreezePleaseWork){
            this.gameObject.getComponent(Polygon).fillStyle = "green"
        }

    }
    
    onCollisionStay(other, minimumTransformVector){
        this.gameObject.getComponent(Polygon).fillStyle = "red"
        this.thisFrameFreeze = true
    }
}
