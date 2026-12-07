class FlagGameObject extends GameObject{
    constructor(){
        super("FlagGameObject", [], "background")
        this.addComponent(new Polygon(), {fillStyle: 'red', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new FlagController)
        this.transform.scale = new Vector2(15, 15)
    }
}
