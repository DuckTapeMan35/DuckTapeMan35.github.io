{
  description = "Portfolio site — Astro + Zig/WASM";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { self, nixpkgs }:
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        packages = [
          pkgs.nodejs_24
          pkgs.zig_0_17
          pkgs.zls_0_17
          pkgs.d2
        ];

        shellHook = ''
          echo "portfolio dev shell"
          echo "  node $(node --version)"
          echo "  zig  $(zig version)"
        '';
      };
    };
}
