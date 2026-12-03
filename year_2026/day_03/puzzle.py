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
    count = 0

    for px, py in points:
        for qx, qy in points:
            dx, dy = qx - px, qy - py
            if dx == 0 and dy == 0:
                continue
            if (px - dy, py + dx) in points and (qx - dy, qy + dx) in points:
                count += 1

    return count // 4


if __name__ == '__main__':
    assert part_1(read_input("test_input.txt")) == 1
    assert part_2(read_input("test_input.txt")) == 5

    print("Part 1:", format_solution(lambda: part_1(read_input("input.txt"))))
    print("Part 2:", format_solution(lambda: part_2(read_input("input.txt"))))
