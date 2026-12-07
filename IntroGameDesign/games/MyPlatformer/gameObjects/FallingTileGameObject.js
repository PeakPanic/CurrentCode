class FallingTileGameObject extends GameObject{
    constructor(){
        super("FallingTileGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'grey', points: Assets.square})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new FallingTileController)
        this.transform.scale = new Vector2(100,15)
    }
}
