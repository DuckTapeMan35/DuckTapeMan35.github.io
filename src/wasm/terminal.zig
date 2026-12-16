const std = @import("std");

// Required for wasm32-freestanding in Zig 0.16+ so std doesn't pull in
// OS-backed debug I/O. Don't use std.debug.print or std.fs here.
pub const std_options_debug_io: std.Io = std.Io.failing;

var in_buf: [256]u8 = undefined;
var out_buf: [512]u8 = undefined;
var out_len: u32 = 0;

export fn input_ptr() u32 {
    return @intFromPtr(&in_buf);
}

export fn input_cap() u32 {
    return @intCast(in_buf.len);
}

export fn output_ptr() u32 {
    return @intFromPtr(&out_buf);
}

export fn output_len() u32 {
    return out_len;
}

export fn handle(len: u32) u32 {
    const n: usize = @min(@as(usize, len), in_buf.len);
    const line = in_buf[0..n];
    out_len = 0;

    if (line.len == 0) return 0;

    if (std.mem.eql(u8, line, "help")) {
        const text = "help  ls  cat <project>  open <project>  whoami  clear";
        @memcpy(out_buf[0..text.len], text);
        out_len = @intCast(text.len);
        return 1;
    }

    const msg = std.fmt.bufPrint(&out_buf, "unknown command: {s}", .{line}) catch return 5;
    out_len = @intCast(msg.len);
    return 5;
}
