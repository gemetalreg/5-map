
type Entry = {
  key: string;
  value: any;
  next?: Entry;
};

class Map {
  private buckets: Array<Entry | undefined>;
  private capacity: number;
  private size: number;

  constructor(initialCapacity: number = 16) {
    this.capacity = initialCapacity;
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  // Простая хеш-функция: сумма кодов символов строки
  private hash(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % this.capacity;
  }

  set(key: string, value: any): void {
    const index = this.hash(key);
    let current = this.buckets[index];

    if (!current) {
      this.buckets[index] = { key, value };
      this.size++;
      return;
    }

    // проверяем наличие ключа в списке
    let prev: Entry | undefined = undefined;
    while (current) {
      if (current.key === key) {
        current.value = value; // обновляем значение
        return;
      }
      prev = current;
      current = current.next!;
    }

    // добавляем в начало связного списка
    const newEntry: Entry = { key, value, next: this.buckets[index] };
    this.buckets[index] = newEntry;
    this.size++;
  }

  get(key: string): any | undefined {
    const index = this.hash(key);
    let current = this.buckets[index];

    while (current) {
      if (current.key === key) {
        return current.value;
      }
      current = current.next;
    }
    return undefined;
  }

  delete(key: string): boolean {
    const index = this.hash(key);
    let current = this.buckets[index];
    let prev: Entry | undefined = undefined;

    while (current) {
      if (current.key === key) {
        if (prev) {
          prev.next = current.next;
        } else {
          this.buckets[index] = current.next;
        }
        this.size--;
        return true;
      }
      prev = current;
      current = current.next;
    }
    return false;
  }

  clear(): void {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  getSize(): number {
    return this.size;
  }
}
