export class Product {
  private id: number;
  private name: string;
  private price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  public get getId(): number {
    return this.id;
  }

  public get getName(): string {
    return this.name;
  }

  public get getPrice(): number {
    return this.price;
  }

  public set setName(name: string) {
    this.name = name;
  }

  public set setPrice(price: number) {
    this.price = price;
  }
}
