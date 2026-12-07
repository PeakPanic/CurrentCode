class FlagController extends Component{
    start(){
        
    }
    update(){

        //find abs value of positions and give it a general area that they need to be in to raise the flag
        //also check the last global position to make sure we aren't subtracting progress
        if (
            Globals.LastPosition == 0 &&
            Math.abs(this.gameObject.transform.position.x - GameObject.find("SquareGameObject").transform.position.x) < 50 &&
            Math.abs(this.gameObject.transform.position.y - GameObject.find("SquareGameObject").transform.position.y) < 150
        ){
            if(this.gameObject.transform.position.y > -780){
                this.gameObject.transform.position.y -= 1
            }
            else{
                Globals.LastPosition = 1
            }
        }
    }
}
