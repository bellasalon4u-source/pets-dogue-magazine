(function () {
  "use strict";

  if (window.__pdDetailStatus20261201) return;
  window.__pdDetailStatus20261201 = true;

  const style = document.createElement("style");
  style.id = "pd-detail-status-style-20261201";
  style.textContent = `
    #detailOverlay .modal.pd-detail-policy-confirmed #detailActions .pd-vote-row {
      padding: 10px !important;
      border: 2px solid #168443 !important;
      border-radius: 14px !important;
      background: #dff3e4 !important;
    }

    #detailOverlay .modal.pd-detail-policy-confirmed #detailActions .pd-vote-btn.yes {
      border-color: #087a3b !important;
      background: #168443 !important;
      color: #fff !important;
    }

    #detailOverlay .modal.pd-detail-policy-unknown #detailActions .pd-vote-row {
      padding: 10px !important;
      border: 2px solid #d99a00 !important;
      border-radius: 14px !important;
      background: #fff2cc !important;
    }

    #detailOverlay .modal.pd-detail-policy-rejected #detailActions .pd-vote-row {
      padding: 10px !important;
      border: 2px solid #d51f3a !important;
      border-radius: 14px !important;
      background: #fde8eb !important;
    }

    #detailOverlay .modal.pd-detail-policy-rejected #detailActions .pd-vote-btn.no {
      border-color: #b51f31 !important;
      background: #d62839 !important;
      color: #fff !important;
    }
  `;
  document.head.appendChild(style);

  function installDetailStatus() {
    const originalOpenDetail = window.openDetail;

    if (typeof originalOpenDetail !== "function") {
      window.setTimeout(installDetailStatus, 100);
      return;
    }

    if (originalOpenDetail.__pdDetailStatusWrapped) return;

    function openDetailWithStatus(place) {
      const result = originalOpenDetail.apply(this, arguments);
      const modal = document.querySelector("#detailOverlay .modal");

      if (!modal) return result;

      modal.classList.remove(
        "pd-detail-policy-confirmed",
        "pd-detail-policy-unknown",
        "pd-detail-policy-rejected"
      );

      let policy = null;

      if (typeof window.policyInfo === "function") {
        try {
          policy = window.policyInfo(place);
        } catch (error) {
          policy = null;
        }
      }

      if (policy && policy.confirmed === true) {
        modal.classList.add("pd-detail-policy-confirmed");
      } else if (
        (policy && policy.rejected === true) ||
        (place && place.allowsDogs === false)
      ) {
        modal.classList.add("pd-detail-policy-rejected");
      } else {
        modal.classList.add("pd-detail-policy-unknown");
      }

      return result;
    }

    openDetailWithStatus.__pdDetailStatusWrapped = true;
    window.openDetail = openDetailWithStatus;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installDetailStatus, {
      once: true
    });
  } else {
    installDetailStatus();
  }
})();
