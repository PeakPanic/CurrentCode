class SingleControllerObject extends GameObject{
    constructor(){
        super("SingleControllerObject", [], "default")
        //this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new LeafController())
        //this.transform.scale = new Vector2(1,1)
    }
}
