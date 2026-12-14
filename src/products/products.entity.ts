export class Product {
  private id: number;
  private name: string;
  private price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  public get _id(): number {
    return this.id;
  }

  public get _name(): string {
    return this.name;
  }

  public get _price(): number {
    return this.price;
  }
}
