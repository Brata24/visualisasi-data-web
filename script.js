/* ==========================================================================
   Script Visualisasi Data Kendaraan Motor & Mobil Indonesia 2025 (Chart.js)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.VEHICLE_DATA_2025;
  if (!DATA) {
    console.error("Dataset VEHICLE_DATA_2025 tidak ditemukan.");
    return;
  }

  const nf = new Intl.NumberFormat("id-ID");
  const pf = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function formatUnit(val) {
    return nf.format(val) + " unit";
  }

  function formatAxisShort(val) {
    const abs = Math.abs(val);
    if (abs >= 1_000_000) {
      const jt = val / 1_000_000;
      return (Number.isInteger(jt) ? jt : jt.toFixed(1).replace(".", ",")) + " jt";
    }
    if (abs >= 1_000) {
      const rb = val / 1_000;
      return (Number.isInteger(rb) ? rb : rb.toFixed(0)) + " rb";
    }
    return nf.format(val);
  }

  // Konfigurasi warna editorial yang konsisten dengan CSS
  const PALETTE = {
    motor: "#1d4e6b",
    motorFill: "rgba(29, 78, 107, 0.10)",
    mobil: "#c4552d",
    mobilFill: "rgba(196, 85, 45, 0.10)",
    truk: "#477858",
    bus: "#c9962b",
    grid: "#eae7df",
    ink: "#191918",
    muted: "#6e6c65",
    pieMerek: [
      "#1d4e6b", // Toyota
      "#c4552d", // Daihatsu
      "#477858", // Mitsubishi Motors
      "#c9962b", // Suzuki
      "#3b7a8c", // Honda
      "#8c4a32", // BYD
      "#6c6a61"  // Merek Lainnya
    ]
  };

  // Set default tipografi Chart.js
  Chart.defaults.font.family =
    '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = PALETTE.muted;

  const TOOLTIP_BASE = {
    backgroundColor: "#191918",
    titleColor: "#ffffff",
    bodyColor: "#f5f4ef",
    borderColor: "#383734",
    borderWidth: 1,
    padding: 10,
    cornerRadius: 4,
    displayColors: true,
    boxPadding: 5
  };

  /* ------------------------------------------------------------------------
     1. LINE CHART: Tren Penjualan Bulanan Sepeda Motor & Mobil (2025)
     ------------------------------------------------------------------------ */
  const lineCtx = document.getElementById("lineChart").getContext("2d");
  const bulanLabels = DATA.penjualanBulanan.map((d) => d.singkat);
  const motorBulanan = DATA.penjualanBulanan.map((d) => d.motor);
  const mobilBulanan = DATA.penjualanBulanan.map((d) => d.mobil);

  function buildLineConfig(mode) {
    const datasets = [];
    const dualAxis = mode === "both";

    if (mode === "both" || mode === "motor") {
      datasets.push({
        label: "Sepeda Motor Domestik (AISI)",
        data: motorBulanan,
        yAxisID: "yMotor",
        borderColor: PALETTE.motor,
        backgroundColor: PALETTE.motorFill,
        pointBackgroundColor: PALETTE.motor,
        pointBorderColor: "#ffffff",
        pointBorderWidth: 1.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.4,
        tension: 0.22,
        fill: mode === "motor"
      });
    }

    if (mode === "both" || mode === "mobil") {
      datasets.push({
        label: "Mobil Wholesales (GAIKINDO)",
        data: mobilBulanan,
        yAxisID: dualAxis ? "yMobil" : "yMotor",
        borderColor: PALETTE.mobil,
        backgroundColor: PALETTE.mobilFill,
        pointBackgroundColor: PALETTE.mobil,
        pointBorderColor: "#ffffff",
        pointBorderWidth: 1.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.4,
        borderDash: dualAxis ? [5, 3] : [],
        tension: 0.22,
        fill: mode === "mobil"
      });
    }

    const leftTitle =
      mode === "mobil" ? "Mobil Wholesales (unit)" : "Sepeda Motor (unit)";

    const scales = {
      x: {
        title: {
          display: true,
          text: "Bulan (Tahun 2025)",
          color: PALETTE.ink,
          font: { weight: "600", size: 12 }
        },
        grid: { display: false }
      },
      yMotor: {
        type: "linear",
        position: "left",
        beginAtZero: false,
        title: {
          display: true,
          text: leftTitle,
          color: mode === "mobil" ? PALETTE.mobil : PALETTE.motor,
          font: { weight: "600", size: 12 }
        },
        grid: { color: PALETTE.grid },
        ticks: {
          callback: (value) => formatAxisShort(value)
        }
      }
    };

    if (dualAxis) {
      scales.yMobil = {
        type: "linear",
        position: "right",
        beginAtZero: false,
        title: {
          display: true,
          text: "Mobil Wholesales (unit)",
          color: PALETTE.mobil,
          font: { weight: "600", size: 12 }
        },
        grid: { drawOnChartArea: false },
        ticks: {
          callback: (value) => formatAxisShort(value)
        }
      };
    }

    return {
      type: "line",
      data: {
        labels: bulanLabels,
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        plugins: {
          legend: {
            position: "top",
            align: "start",
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              color: PALETTE.ink,
              font: { weight: "600", size: 12 }
            }
          },
          tooltip: {
            ...TOOLTIP_BASE,
            callbacks: {
              title: (items) => {
                const idx = items[0].dataIndex;
                return DATA.penjualanBulanan[idx].bulan + " 2025";
              },
              label: (ctx) => " " + ctx.dataset.label + ": " + formatUnit(ctx.parsed.y)
            }
          }
        },
        scales
      }
    };
  }

  let lineChart = new Chart(lineCtx, buildLineConfig("both"));

  document.querySelectorAll("[data-line-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-line-mode]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-line-mode");
      lineChart.destroy();
      lineChart = new Chart(lineCtx, buildLineConfig(mode));
    });
  });

  /* ------------------------------------------------------------------------
     2. PIE CHART: Proporsi Kendaraan Bermotor / Pangsa Merek Mobil (2025)
     ------------------------------------------------------------------------ */
  const pieCtx = document.getElementById("pieChart").getContext("2d");
  const pieDescEl = document.getElementById("desc-pie-chart");
  const pieBreakdownEl = document.getElementById("pieBreakdown");

  function getPieDataset(mode) {
    if (mode === "merek") {
      // Ambil 6 merek teratas + gabungkan sisanya agar proporsi pie mudah dibaca
      const top6 = DATA.merekMobilTop10.slice(0, 6);
      const sisanyaUnit = DATA.merekMobilTop10
        .slice(6)
        .reduce((acc, cur) => acc + cur.unit, 0);
      const totalWholesales = DATA.metadata.totalPenjualan2025.mobilWholesalesGaikindo;

      const items = [
        ...top6.map((m, idx) => ({
          label: m.merek,
          unit: m.unit,
          persen: (m.unit / totalWholesales) * 100,
          color: PALETTE.pieMerek[idx]
        })),
        {
          label: "Merek Lainnya (Fuso, Isuzu, Chery, Hyundai, dll.)",
          shortLabel: "Merek Lainnya",
          unit: sisanyaUnit,
          persen: (sisanyaUnit / totalWholesales) * 100,
          color: PALETTE.pieMerek[6]
        }
      ];

      return {
        desc: "Komposisi pangsa pasar wholesales mobil nasional tahun 2025 (total 803.687 unit, GAIKINDO).",
        items
      };
    }

    const pop = DATA.metadata.totalPopulasiNasional;
    const items = [
      {
        label: "Sepeda Motor",
        unit: pop.sepedaMotor,
        persen: (pop.sepedaMotor / pop.total) * 100,
        color: PALETTE.motor
      },
      {
        label: "Mobil Penumpang",
        unit: pop.mobilPenumpang,
        persen: (pop.mobilPenumpang / pop.total) * 100,
        color: PALETTE.mobil
      },
      {
        label: "Truk / Mobil Barang",
        unit: pop.truk,
        persen: (pop.truk / pop.total) * 100,
        color: PALETTE.truk
      },
      {
        label: "Bus",
        unit: pop.bus,
        persen: (pop.bus / pop.total) * 100,
        color: PALETTE.bus
      }
    ];

    return {
      desc: "Komposisi populasi kendaraan bermotor terdaftar menurut jenis secara nasional (total 172.938.093 unit, BPS 2025).",
      items
    };
  }

  function renderPieBreakdown(items) {
    pieBreakdownEl.innerHTML = items
      .map(
        (item) => `
        <div class="pie-row">
          <span class="pie-row-label">
            <i class="swatch" style="background-color:${item.color}"></i>
            ${item.shortLabel || item.label}
          </span>
          <span class="pie-row-val">
            ${nf.format(item.unit)} (<strong>${pf.format(item.persen)}%</strong>)
          </span>
        </div>
      `
      )
      .join("");
  }

  function buildPieConfig(mode) {
    const datasetInfo = getPieDataset(mode);
    pieDescEl.textContent = datasetInfo.desc;
    renderPieBreakdown(datasetInfo.items);

    return {
      type: "pie",
      data: {
        labels: datasetInfo.items.map((i) => i.shortLabel || i.label),
        datasets: [
          {
            data: datasetInfo.items.map((i) => i.unit),
            backgroundColor: datasetInfo.items.map((i) => i.color),
            borderColor: "#ffffff",
            borderWidth: 2,
            hoverOffset: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            ...TOOLTIP_BASE,
            callbacks: {
              label: (ctx) => {
                const item = datasetInfo.items[ctx.dataIndex];
                return ` ${item.label}: ${formatUnit(item.unit)} (${pf.format(item.persen)}%)`;
              }
            }
          }
        }
      }
    };
  }

  let pieChart = new Chart(pieCtx, buildPieConfig("jenis"));

  document.querySelectorAll("[data-pie-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-pie-mode]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-pie-mode");
      pieChart.destroy();
      pieChart = new Chart(pieCtx, buildPieConfig(mode));
    });
  });

  /* ------------------------------------------------------------------------
     3. BAR CHART PROVINSI: Perbandingan Sepeda Motor vs Mobil Penumpang (2025)
     ------------------------------------------------------------------------ */
  const barProvCtx = document.getElementById("barProvinsiChart").getContext("2d");
  const regionSelect = document.getElementById("regionSelect");
  let currentProvMode = "both";

  function getFilteredProvinces() {
    const region = regionSelect.value;
    let rows = [...DATA.provinsi];

    if (region === "top10") {
      const sortKey =
        currentProvMode === "mobil"
          ? "mobilPenumpang"
          : currentProvMode === "motor"
          ? "sepedaMotor"
          : "total";
      rows.sort((a, b) => b[sortKey] - a[sortKey]);
      return rows.slice(0, 10);
    }

    rows = rows.filter((r) => r.pulau === region);
    rows.sort((a, b) => b.total - a.total);
    return rows;
  }

  function buildBarProvConfig() {
    const rows = getFilteredProvinces();
    const labels = rows.map((r) => r.provinsi);
    const datasets = [];

    if (currentProvMode === "both" || currentProvMode === "motor") {
      datasets.push({
        label: "Sepeda Motor",
        data: rows.map((r) => r.sepedaMotor),
        backgroundColor: PALETTE.motor,
        borderRadius: 3,
        maxBarThickness: 34
      });
    }

    if (currentProvMode === "both" || currentProvMode === "mobil") {
      datasets.push({
        label: "Mobil Penumpang",
        data: rows.map((r) => r.mobilPenumpang),
        backgroundColor: PALETTE.mobil,
        borderRadius: 3,
        maxBarThickness: 34
      });
    }

    return {
      type: "bar",
      data: {
        labels,
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        plugins: {
          legend: {
            position: "top",
            align: "start",
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              color: PALETTE.ink,
              font: { weight: "600", size: 12 }
            }
          },
          tooltip: {
            ...TOOLTIP_BASE,
            callbacks: {
              label: (ctx) => " " + ctx.dataset.label + ": " + formatUnit(ctx.parsed.y),
              afterBody: (items) => {
                const idx = items[0].dataIndex;
                const row = rows[idx];
                const rasio = (row.sepedaMotor / row.mobilPenumpang).toFixed(1).replace(".", ",");
                return `Total semua jenis: ${formatUnit(row.total)} (Rasio motor:mobil = ${rasio} : 1)`;
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Provinsi",
              color: PALETTE.ink,
              font: { weight: "600", size: 12 }
            },
            grid: { display: false },
            ticks: {
              maxRotation: 35,
              minRotation: 0,
              autoSkip: false,
              font: { size: 11 }
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "Jumlah Kendaraan Terdaftar (unit)",
              color: PALETTE.ink,
              font: { weight: "600", size: 12 }
            },
            grid: { color: PALETTE.grid },
            ticks: {
              callback: (val) => formatAxisShort(val)
            }
          }
        }
      }
    };
  }

  let barProvChart = new Chart(barProvCtx, buildBarProvConfig());

  function refreshBarProvChart() {
    barProvChart.destroy();
    barProvChart = new Chart(barProvCtx, buildBarProvConfig());
  }

  regionSelect.addEventListener("change", refreshBarProvChart);

  document.querySelectorAll("[data-prov-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-prov-mode]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentProvMode = btn.getAttribute("data-prov-mode");
      refreshBarProvChart();
    });
  });

  /* ------------------------------------------------------------------------
     4. BAR CHART HORIZONTAL: 10 Merek Mobil Terlaris 2025 (GAIKINDO)
     ------------------------------------------------------------------------ */
  const barMerekCtx = document.getElementById("barMerekChart").getContext("2d");
  const top10Merek = DATA.merekMobilTop10.filter((m) => m.peringkat <= 10);

  function colorByOrigin(asal) {
    if (asal === "Tiongkok") return PALETTE.mobil;
    if (asal === "Korea Selatan") return PALETTE.truk;
    return PALETTE.motor;
  }

  new Chart(barMerekCtx, {
    type: "bar",
    data: {
      labels: top10Merek.map((m) => m.merek),
      datasets: [
        {
          label: "Wholesales 2025 (unit)",
          data: top10Merek.map((m) => m.unit),
          backgroundColor: top10Merek.map((m) => colorByOrigin(m.asal)),
          borderRadius: 3,
          barThickness: 18
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP_BASE,
          callbacks: {
            label: (ctx) => {
              const item = top10Merek[ctx.dataIndex];
              return ` Wholesales: ${formatUnit(item.unit)} (${pf.format(item.pangsa)}% pangsa nasional)`;
            },
            afterLabel: (ctx) => {
              const item = top10Merek[ctx.dataIndex];
              return ` Negara asal merek: ${item.asal}`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Volume Distribusi Wholesales (unit)",
            color: PALETTE.ink,
            font: { weight: "600", size: 12 }
          },
          grid: { color: PALETTE.grid },
          ticks: {
            callback: (val) => formatAxisShort(val)
          }
        },
        y: {
          title: {
            display: true,
            text: "Merek Mobil",
            color: PALETTE.ink,
            font: { weight: "600", size: 12 }
          },
          grid: { display: false },
          ticks: {
            color: PALETTE.ink,
            font: { weight: "500", size: 11.5 }
          }
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. TABEL DATA INTERAKTIF & LINK UNDUH CSV
     ------------------------------------------------------------------------ */
  const tableHead = document.getElementById("tableHead");
  const tableBody = document.getElementById("tableBody");
  const tableFoot = document.getElementById("tableFoot");
  const searchInput = document.getElementById("provinceSearch");
  const downloadCsvLink = document.getElementById("downloadCsvLink");

  let activeTab = "provinsi";

  function renderTable() {
    if (activeTab === "provinsi") {
      searchInput.style.display = "";
      downloadCsvLink.href = "data/bps_populasi_kendaraan_provinsi_2025.csv";

      const q = searchInput.value.trim().toLowerCase();
      const filtered = DATA.provinsi
        .filter(
          (r) =>
            !q ||
            r.provinsi.toLowerCase().includes(q) ||
            r.pulau.toLowerCase().includes(q)
        )
        .sort((a, b) => b.total - a.total);

      tableHead.innerHTML = `
        <tr>
          <th>No</th>
          <th>Provinsi</th>
          <th>Wilayah Kepulauan</th>
          <th class="num">Sepeda Motor</th>
          <th class="num">Mobil Penumpang</th>
          <th class="num">Truk</th>
          <th class="num">Bus</th>
          <th class="num">Total Kendaraan</th>
        </tr>
      `;

      if (filtered.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align:center;color:#75736c;padding:20px;">
              Tidak ada provinsi yang cocok dengan kata kunci pencarian.
            </td>
          </tr>
        `;
      } else {
        tableBody.innerHTML = filtered
          .map(
            (r, i) => `
            <tr>
              <td>${i + 1}</td>
              <td><strong>${r.provinsi}</strong></td>
              <td>${r.pulau}</td>
              <td class="num">${nf.format(r.sepedaMotor)}</td>
              <td class="num">${nf.format(r.mobilPenumpang)}</td>
              <td class="num">${nf.format(r.truk)}</td>
              <td class="num">${nf.format(r.bus)}</td>
              <td class="num"><strong>${nf.format(r.total)}</strong></td>
            </tr>
          `
          )
          .join("");
      }

      const sum = filtered.reduce(
        (acc, r) => {
          acc.motor += r.sepedaMotor;
          acc.mobil += r.mobilPenumpang;
          acc.truk += r.truk;
          acc.bus += r.bus;
          acc.total += r.total;
          return acc;
        },
        { motor: 0, mobil: 0, truk: 0, bus: 0, total: 0 }
      );

      tableFoot.innerHTML = `
        <tr>
          <td colspan="3">Total (${filtered.length} Provinsi)</td>
          <td class="num">${nf.format(sum.motor)}</td>
          <td class="num">${nf.format(sum.mobil)}</td>
          <td class="num">${nf.format(sum.truk)}</td>
          <td class="num">${nf.format(sum.bus)}</td>
          <td class="num">${nf.format(sum.total)}</td>
        </tr>
      `;
    } else if (activeTab === "bulanan") {
      searchInput.style.display = "none";
      downloadCsvLink.href = "data/aisi_gaikindo_penjualan_bulanan_2025.csv";

      tableHead.innerHTML = `
        <tr>
          <th>No</th>
          <th>Bulan (2025)</th>
          <th class="num">Sepeda Motor Domestik (AISI)</th>
          <th class="num">Mobil Wholesales (GAIKINDO)</th>
          <th class="num">Total Distribusi Baru</th>
        </tr>
      `;

      tableBody.innerHTML = DATA.penjualanBulanan
        .map(
          (b) => `
          <tr>
            <td>${b.bulanKe}</td>
            <td><strong>${b.bulan} 2025</strong></td>
            <td class="num">${nf.format(b.motor)}</td>
            <td class="num">${nf.format(b.mobil)}</td>
            <td class="num"><strong>${nf.format(b.motor + b.mobil)}</strong></td>
          </tr>
        `
        )
        .join("");

      const totMotor = DATA.metadata.totalPenjualan2025.sepedaMotorDomestikAisi;
      const totMobil = DATA.metadata.totalPenjualan2025.mobilWholesalesGaikindo;

      tableFoot.innerHTML = `
        <tr>
          <td colspan="2">Total Januari&ndash;Desember 2025</td>
          <td class="num">${nf.format(totMotor)}</td>
          <td class="num">${nf.format(totMobil)}</td>
          <td class="num">${nf.format(totMotor + totMobil)}</td>
        </tr>
      `;
    } else {
      searchInput.style.display = "none";
      downloadCsvLink.href = "data/gaikindo_top10_merek_mobil_2025.csv";

      tableHead.innerHTML = `
        <tr>
          <th>Peringkat</th>
          <th>Merek Mobil</th>
          <th>Negara Asal</th>
          <th class="num">Wholesales 2025 (Unit)</th>
          <th class="num">Pangsa Pasar (%)</th>
        </tr>
      `;

      tableBody.innerHTML = DATA.merekMobilTop10
        .map(
          (m) => `
          <tr>
            <td>${m.peringkat <= 10 ? m.peringkat : "&mdash;"}</td>
            <td><strong>${m.merek}</strong></td>
            <td>${m.asal}</td>
            <td class="num">${nf.format(m.unit)}</td>
            <td class="num">${pf.format(m.pangsa)}%</td>
          </tr>
        `
        )
        .join("");

      tableFoot.innerHTML = `
        <tr>
          <td colspan="3">Total Wholesales Nasional 2025</td>
          <td class="num">${nf.format(DATA.metadata.totalPenjualan2025.mobilWholesalesGaikindo)}</td>
          <td class="num">100,00%</td>
        </tr>
      `;
    }
  }

  document.querySelectorAll("[data-table-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-table-tab]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeTab = btn.getAttribute("data-table-tab");
      renderTable();
    });
  });

  searchInput.addEventListener("input", renderTable);

  // Render tabel awal
  renderTable();
})();
