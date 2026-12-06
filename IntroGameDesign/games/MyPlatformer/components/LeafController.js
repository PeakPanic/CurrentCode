class LeafController extends Component{
    num = 0
    update(){
        while(this.num < 150){
            instantiate(new LeafGameObject(), new Vector2(1800 + (750 - 1500*Math.random()),-950 - (350 - 700*Math.random())),(Math.PI * Math.random()))
            this.num++
        }
    }
}
