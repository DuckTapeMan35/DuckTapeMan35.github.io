const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.resolveTargetQuery(.{
        .cpu_arch = .wasm32,
        .os_tag = .freestanding,
    });
    const optimize = b.standardOptimizeOption(.{});

    const wasm = b.addExecutable(.{
        .name = "terminal",
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/wasm/terminal.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });

    wasm.entry = .disabled; // no _start; JS calls exported functions
    wasm.rdynamic = true; // keep `export fn` symbols
    wasm.export_memory = true;

    // Put the generated module in Astro's public directory.
    const install = b.addInstallFile(
        wasm.getEmittedBin(),
        "../public/wasm/terminal.wasm",
    );
    b.getInstallStep().dependOn(&install.step);
}
