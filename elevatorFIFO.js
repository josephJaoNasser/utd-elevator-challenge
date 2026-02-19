export default class ElevatorFIFO {
  constructor() {
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders = []
  }

  dispatch(){
    while(this.requests.length){
      const request = this.requests.shift()
      this._serveRequest(request)
    }
  }

  _serveRequest(person){
    while(this.currentFloor < person.currentFloor){
      this.currentFloor++
      this.floorsTraversed++
    }
    while(this.currentFloor > person.currentFloor){
      this.currentFloor--
      this.floorsTraversed++
    }
    this.stops++

    while(this.currentFloor < person.dropOffFloor){
      this.currentFloor++
      this.floorsTraversed++
    }
    while(this.currentFloor > person.dropOffFloor){
      this.currentFloor--
      this.floorsTraversed++
    }
    this.stops++
  }

  reset(){
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders = []
  }
}
