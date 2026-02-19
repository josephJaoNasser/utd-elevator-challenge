export default class Elevator {
  constructor() {
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders= []
  }

  dispatch(){
    const allFloors = []
    this.requests.forEach(r => {
      allFloors.push(r.currentFloor)
      allFloors.push(r.dropOffFloor)
    })
    const maxFloor = Math.max(...allFloors)
    const minFloor = Math.min(...allFloors)

    while(this.currentFloor < maxFloor){
      this.moveUp()
      this.hasPickup()
      this.hasDropoff()
    }
    while(this.currentFloor > minFloor && (this.requests.length || this.riders.length)){
      this.moveDown()
      this.hasPickup()
      this.hasDropoff()
    }

    if(this.checkReturnToLoby()){
      this.returnToLoby()
    }
  }

  goToFloor(person){
    const pending = this.requests.splice(0)
    this.requests.push(person)

    while(this.currentFloor < person.currentFloor){
      this.moveUp()
    }
    while(this.currentFloor > person.currentFloor){
      this.moveDown()
    }
    this.hasPickup()
    this.hasDropoff()

    while(this.currentFloor < person.dropOffFloor){
      this.moveUp()
    }
    while(this.currentFloor > person.dropOffFloor){
      this.moveDown()
    }
    this.hasDropoff()

    this.requests.push(...pending)

    if(this.checkReturnToLoby()){
      this.returnToLoby()
    }
  }

  moveUp(){
    this.currentFloor++
    this.floorsTraversed++
    if(this.hasStop()){
      this.stops++
    }    
  }

  moveDown(){
    if(this.currentFloor > 0){      
      this.currentFloor--
      this.floorsTraversed++
      if(this.hasStop()){
        this.stops++
      }
    }
  }

  hasStop(){
    const pickupMatch = this.requests.some(r => r.currentFloor === this.currentFloor)
    const dropoffMatch = this.riders.some(r => r.dropOffFloor === this.currentFloor)
    return pickupMatch || dropoffMatch
  }

  hasPickup(){
    const pickups = this.requests.filter(r => r.currentFloor === this.currentFloor)
    pickups.forEach(r => {
      this.requests.splice(this.requests.indexOf(r), 1)
      this.riders.push(r)
    })
  }

  hasDropoff(){
    this.riders = this.riders.filter(r => r.dropOffFloor !== this.currentFloor)
  }

  checkReturnToLoby(){
    return this.riders.length === 0 && new Date().getHours() < 12
  }

  returnToLoby(){
    while(this.currentFloor > 0){
      this.moveDown()
    }
  }

  reset(){
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders = []
  }
}
