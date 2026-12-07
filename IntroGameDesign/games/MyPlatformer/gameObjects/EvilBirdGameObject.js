class EvilBirdGameObject extends GameObject{
    constructor(){
        super("EvilBirdGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'black', points: Assets.triangle})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
        this.addComponent(new EvilBirdController)
        this.transform.scale = new Vector2(25,25)
    }
}
