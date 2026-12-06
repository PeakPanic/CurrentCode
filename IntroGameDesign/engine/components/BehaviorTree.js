class BehaviorTree extends Component{
    static RUNNING = 0
    static FAILED = 1
    static SUCCEEDED = 2

    root

    update(){
        this.root.update(this.gameObject)
    }
}