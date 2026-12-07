class MovingTileGameObject extends GameObject{
    constructor(){
        super("MovingTileGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'green', points: Assets.square})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new MovingTileController)
        this.transform.scale = new Vector2(75,15)
    }
}
