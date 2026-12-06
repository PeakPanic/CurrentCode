class TreeBricks extends GameObject{
    constructor(){
        super("TreeBricks", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'rgb(49, 31, 10)', points: Assets.square})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new TreeBricksController)
        this.transform.scale = new Vector2(100,25)
    }
}
