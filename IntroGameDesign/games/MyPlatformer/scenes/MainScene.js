class MainScene extends Scene{
  constructor(){
    super("rgb(152, 188, 255)")

    if(Globals.LastPosition == 0){
      this.instantiate(new SquareGameObject(), new Vector2(0,0), 0)
    }
    else if(Globals.LastPosition == 1){
      this.instantiate(new SquareGameObject(), new Vector2(5000, -800), 0)
    }


    //platforms
    this.instantiate(new PlatformGameObject(), new Vector2(500, 225), 0)
    this.instantiate(new PlatformPathGameObject(), new Vector2(500, 200), 0)
    this.instantiate(new PlatformPathColliderGameObject(), new Vector2(500, 200),0)
    let treeTrunk = this.instantiate(new PlatformGameObject(), new Vector2(1800, 254), Math.PI/2)
    treeTrunk.transform.scale = new Vector2(1000, 301)
    treeTrunk.getComponent(Polygon).fillStyle = "rgb(116, 85, 51)"
    let trunkBase = this.instantiate(new TreeBricks(), new Vector2(1825, 599), 0)
    trunkBase.transform.scale = new Vector2(325, 400)
    this.instantiate(new TreeBricks(), new Vector2(1524, -49), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(1524, -248), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(1524, -447), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(1524, -646), Math.PI/2)
   // this.instantiate(new TreeBricks(), new Vector2(1524, -845), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(2125, 150), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(2125, -49), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(2125, -248), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(2125, -447), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(2125, -646), Math.PI/2)
   // this.instantiate(new TreeBricks(), new Vector2(2125, -845), Math.PI/2)
    this.instantiate(new TreeBricks(), new Vector2(1600, 0), 0)
    this.instantiate(new TreeBricks(), new Vector2(2050, -200), 0)
    this.instantiate(new TreeBricks(), new Vector2(1600, -350), 0)
    this.instantiate(new TreeBricks(), new Vector2(2050, -550), 0)

    this.instantiate(new FallingTileGameObject(), new Vector2( 2325, -660), 0)
    this.instantiate(new FallingTileGameObject(), new Vector2( 3000, -660), 0)
    this.instantiate(new FallingTileGameObject(), new Vector2( 2750, -660), 0)
    this.instantiate(new FallingTileGameObject(), new Vector2( 3750, -660), 0)
    this.instantiate(new FallingTileGameObject(), new Vector2( 4400, -700), 0)
    this.instantiate(new TreeBricks(), new Vector2(5000, -675), 0)

    this.instantiate(new FlagPoleGameObject(), new Vector2(5000, -750))
    if(Globals.LastPosition == 0){
      this.instantiate(new FlagGameObject(), new Vector2(5020, -720), Math.PI/2)
    }
    else{
      this.instantiate(new FlagGameObject(), new Vector2(5020, -780), Math.PI/2)
    }

    this.instantiate(new MovingTileGameObject(), new Vector2(5500, -700), 0)


    this.instantiate(new TreeGameObject(), new Vector2(0, 40))
    this.instantiate(new CliffGameObject(), new Vector2(-700, -180))
    this.instantiate(new BasicEnemyGameObject(), new Vector2(1000 , 0))
    this.instantiate(new HealthBarGameObject())
    this.instantiate(new UIButton())
    this.instantiate(new GlassesTintGameObject())
    this.instantiate(new SingleControllerObject())

    this.instantiate(new HealthHeartGameObject(), new Vector2(0,0))

    
    // const uiButton = this.instantiate(new UIButton())
    // uiButton.transform.anchorMin = new Vector2(0, 0)
    // uiButton.transform.anchorMax = new Vector2(1, 0)
    // uiButton.transform.offsetUpperLeft = new Vector2(50,50)
    // uiButton.transform.offsetLowerRight = new Vector2(-50,150)

  }
}
