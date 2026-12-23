abstract class Storage<T extends {id : string}> {

    private storage : T[] = []

     addItem(item : T) : void{
        this.storage.push(item)
    }

     removeItem(item : T) : void{
        this.storage = this.storage.filter( i => i.id !== item.id)
     }

     getAllItems(): T[] {
        return [...this.storage]
     }
}