class SquareController extends Component {
  speed = 250
  jump = 350
  cameraVelocity = 0
  
  start() {
    this.secondJump = true
    this.isGrounded = false
    this.timesSinceLastJump = 0
    this.ridgidBody = this.gameObject.getComponent(RigidBody)
    if(Globals.LastPosition == 0){
      Camera.main.transform.position.x = 451
    }
    else{
      Camera.main.transform.position = this.gameObject.transform.position.clone()
    }
  }

  fixed_update(){

  }

  update() {
    this.timesSinceLastJump += 1
  

    //Check to see if the right arrow key is down.
    //If it is, move our character right
    if ((Input.keysDown.includes("ArrowRight")||Input.keysDown.includes("KeyD"))&& this.ridgidBody.velocity.x < this.speed)
      this.ridgidBody.velocity.x += 30

    //Check to see if the left arrow key is down.
    //If it is, move our character left
    if ((Input.keysDown.includes("ArrowLeft")||Input.keysDown.includes("KeyA"))&& this.ridgidBody.velocity.x > -this.speed)
      this.ridgidBody.velocity.x -= 30

    if ((Input.keysDownThisFrame.includes("Space")||Input.keysDownThisFrame.includes("KeyW")) && !this.isGrounded && this.secondJump && this.timesSinceLastJump > 15){
      this.ridgidBody.velocity.y = 0
      this.ridgidBody.velocity.y -= this.jump
      this.secondJump = false
      this.timesSinceLastJump = 0
      console.log(this.transform.position.x)
      console.log(this.transform.position.y)

    }

    //Acceleration
    if (this.ridgidBody.velocity.x > 0)
      this.ridgidBody.velocity.x -= 10
    if (this.ridgidBody.velocity.x < 0)
      this.ridgidBody.velocity.x += 10

    //Camera code
    if(this.gameObject.transform.position.x < 450){
      Camera.main.transform.position.x = Camera.main.transform.position.x + (451 - Camera.main.transform.position.x) * 0.025
    }
    else if(1500 < this.gameObject.transform.position.x && this.gameObject.transform.position.x < 2081){
      if(this.gameObject.transform.position.y <= 0)
        Camera.main.transform.position.y = Camera.main.transform.position.y + (this.gameObject.transform.position.clone().y - Camera.main.transform.position.y) * 0.025
      else
        Camera.main.transform.position.y = Camera.main.transform.position.y + (0 - Camera.main.transform.position.y) * 0.025
      Camera.main.transform.position.x = Camera.main.transform.position.x + (1500 - Camera.main.transform.position.x) * 0.025
    }
    else if(this.gameObject.transform.position.x > 2081 && this.gameObject.transform.position.y > 0){
      this.gameObject.getComponent(Health).health -= 1
    }
    else{
      if(this.gameObject.transform.position.y < -700)
        Camera.main.transform.position.y = Camera.main.transform.position.y + (-700 - Camera.main.transform.position.y) * 0.025

      Camera.main.transform.position.x = Camera.main.transform.position.x + (this.gameObject.transform.position.clone().x - Camera.main.transform.position.x) * 0.025
    }
  }
  
  onCollisionStay(other, minimumTransformVector){
    this.ridgidBody.velocity.y = 0
    this.secondJump = true
    this.isGrounded = true

    if(other.name == "ThrownStickGameObject"){
      this.gameObject.getComponent(Health).health -= 1
    }
    if(other.name == "BasicEnemyGameObject"){
      this.gameObject.getComponent(Health).health -=1
      this.ridgidBody.velocity.x *= -2
      other.getComponent(RigidBody).velocity.x *= -1.5
    }
 
    if (Input.keysDownThisFrame.includes("Space")||Input.keysDownThisFrame.includes("KeyW")){
      this.ridgidBody.velocity.y -= this.jump
      this.isGrounded = false
      this.timesSinceLastJump = 0
    }
  }

  
}
