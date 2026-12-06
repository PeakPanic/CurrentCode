class LeafGameObject extends GameObject{
    constructor(){
        let random = Math.random() * 10
        super("LeafGameObject", [], "leafiguess")
        this.addComponent(new Polygon(), {fillStyle: 'rgb(117, 192, 121)', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new LeafGameObjectController)
        this.transform.scale = new Vector2(20 * random, 20 * random)
    }
}
