# oci/

`setup-oci.sh` adds the gateway's public hostname to the cloud VM's reverse
proxy, which forwards over Tailscale to the gateway at home. The internet
side is handled by a Cloudflare Tunnel, so no port is open anywhere.
