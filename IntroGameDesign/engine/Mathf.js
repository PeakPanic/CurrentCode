class Mathf{
    static lerpNumber(current, goal, percent){
        return current + (current - goal) * percent
    }

    static lerpVector(current, goal, percent){
        return new Vector2((current.x + (current.x - goal.x)*percent.x), (current.y + (current.y - goal.y)*percent.y))
    }
}