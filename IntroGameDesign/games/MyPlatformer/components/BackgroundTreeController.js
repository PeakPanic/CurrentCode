class BackgroundTreeController extends Component{
    lastCameraPositionX = 0
    lastCameraPositionY = 0
    update(){
        this.transform.position.x -= ((this.lastCameraPositionX - Camera.main.transform.position.clone().x) * 0.5)
        this.lastCameraPositionX = Camera.main.transform.position.clone().x
        this.transform.position.y -= ((this.lastCameraPositionY - Camera.main.transform.position.clone().y) * 0.2)
        this.lastCameraPositionY = Camera.main.transform.position.clone().y
    }
}
