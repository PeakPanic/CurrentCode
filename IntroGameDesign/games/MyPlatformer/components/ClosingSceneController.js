class ClosingSceneController extends Component{
    static time;

    start(){
        this.time = 0
    }
    update(){
        this.time ++
        if(this.time > 80){
            if(Input.keysDown.length != 0){
                SceneManager.nextScene = OpeningScene
            }
        }
    }
}
