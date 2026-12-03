from aoc.api import *


def read_input(filename: str) -> list:
    return FileStream(filename).map(Stream.split("")).list()


def part_1(values: list) -> int:
    count = 0
    for x in range(len(values)):
        for y in range(len(values[x])):
            if values[x][y] != "#":
                continue
            for k in range(1, min(len(values) - x, len(values[x]) - y)):
                if values[x][y + k] == "#" and values[x + k][y] == "#" and values[x + k][y + k] == "#":
                    count += 1
    return count


def part_2(values: list) -> int:
    points = {(x, y) for x, row in enumerate(values) for y, c in enumerate(row) if c == "#"}
    squares = set()

    for p in points:
        dists = sorted(((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2, q) for q in points)
        for i in range(len(dists)):
            for j in range(i + 1, len(dists)):
                da, a = dists[i]
                db, b = dists[j]
                if da != db:
                    break

                pa = (a[0] - p[0], a[1] - p[1])
                pb = (b[0] - p[0], b[1] - p[1])
                if pa[0] * pb[0] + pa[1] * pb[1] != 0:
                    continue
                for c in [q for dist, q in dists if dist == da + db]:
                    ca = (a[0] - c[0], a[1] - c[1])
                    cb = (b[0] - c[0], b[1] - c[1])
                    if ca[0] * cb[0] + ca[1] * cb[1] == 0:
                        squares.add(tuple(sorted((p, a, b, c))))
    return len(squares)


if __name__ == '__main__':
    assert part_1(read_input("test_input.txt")) == 1
    assert part_2(read_input("test_input.txt")) == 5

    print("Part 1:", format_solution(lambda: part_1(read_input("input.txt"))))
    print("Part 2:", format_solution(lambda: part_2(read_input("input.txt"))))
