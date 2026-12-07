class FlagPoleGameObject extends GameObject{
    constructor(){
        super("FlagPoleGameObject", [], "background")
        this.addComponent(new Polygon(), {fillStyle: 'black', points: Assets.square})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new FlagPoleGameObjectController)
        this.transform.scale = new Vector2(5,50)
    }
}
