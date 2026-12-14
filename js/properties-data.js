// =============================================
// VELORA ESTATES
// AMERICAN PROPERTY CATALOGUE DATABASE
// =============================================

// IMPORTANT:
// All listings are fictional demonstration data.
// Replace with verified listings before publishing.


// =============================================
// PROPERTY IMAGE COLLECTION
// =============================================

const PROPERTY_IMAGES = {
    ocean: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
    modern: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    luxury: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    villa: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
    estate: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
    mansion: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900",
    mountain: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    contemporary: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    alpine: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=900"
};


// =============================================
// PROPERTY DATABASE
// =============================================

function makeProperty(
    id,
    reference,
    name,
    location,
    state,
    type,
    price,
    bedrooms,
    bathrooms,
    area,
    lotSize,
    yearBuilt,
    status,
    featured,
    date,
    image
) {

    return {
        id,
        reference,
        name,
        location,
        country: "United States",
        state,
        type,
        price,
        bedrooms,
        bathrooms,
        area,
        lotSize,
        yearBuilt,
        status,
        featured,
        date,
        image
    };

}


const VELORA_PROPERTIES = [


    // =========================================
    // HAWAII
    // =========================================

    makeProperty(1, "VE-HI-001", "Oceanfront Luxury Estate", "Maui", "Hawaii", "Estate", 4850000, 5, 6, 5200, 1.2, 2022, "Available", true, "2026-12-10", PROPERTY_IMAGES.ocean),

    makeProperty(2, "VE-HI-002", "Modern Waikiki Penthouse", "Honolulu", "Hawaii", "Penthouse", 2350000, 3, 3, 2800, 0.08, 2023, "Available", true, "2026-12-08", PROPERTY_IMAGES.modern),

    makeProperty(3, "VE-HI-003", "Kona Beachfront Residence", "Kailua-Kona", "Hawaii", "Beachfront", 3250000, 4, 4, 3900, 0.75, 2021, "Under Contract", true, "2026-12-05", PROPERTY_IMAGES.luxury),

    makeProperty(4, "VE-HI-004", "Hawaiian Tropical Villa", "Kauai", "Hawaii", "Villa", 1850000, 4, 3, 3100, 0.9, 2019, "Available", false, "2026-11-28", PROPERTY_IMAGES.villa),

    makeProperty(5, "VE-HI-005", "Luxury Hillside Retreat", "Lahaina", "Hawaii", "Modern Home", 2750000, 4, 4, 3600, 1.1, 2020, "Sold", false, "2026-11-20", PROPERTY_IMAGES.estate),



    // =========================================
    // COLORADO
    // =========================================

    makeProperty(6, "VE-CO-001", "Aspen Mountain Grand Estate", "Aspen", "Colorado", "Mountain Retreat", 6250000, 6, 7, 6800, 2.5, 2022, "Available", true, "2026-12-11", PROPERTY_IMAGES.mountain),

    makeProperty(7, "VE-CO-002", "Contemporary Denver Residence", "Denver", "Colorado", "Modern Home", 1450000, 4, 4, 3400, 0.35, 2024, "Available", true, "2026-12-07", PROPERTY_IMAGES.contemporary),

    makeProperty(8, "VE-CO-003", "Breckenridge Alpine Lodge", "Breckenridge", "Colorado", "Mountain Retreat", 2850000, 5, 5, 4800, 1.4, 2021, "Under Contract", false, "2026-12-01", PROPERTY_IMAGES.alpine),

    makeProperty(9, "VE-CO-004", "Boulder Modern Family Estate", "Boulder", "Colorado", "Estate", 2150000, 5, 4, 4200, 1.8, 2018, "Available", false, "2026-11-25", PROPERTY_IMAGES.modern),

    makeProperty(10, "VE-CO-005", "Colorado Springs Luxury Home", "Colorado Springs", "Colorado", "House", 975000, 4, 3, 2900, 0.6, 2020, "Sold", false, "2026-11-18", PROPERTY_IMAGES.luxury),



    // =========================================
    // TEXAS
    // =========================================

    makeProperty(11, "VE-TX-001", "Austin Grand Modern Estate", "Austin", "Texas", "Estate", 3850000, 6, 7, 6200, 2.1, 2023, "Available", true, "2026-12-12", PROPERTY_IMAGES.estate),

    makeProperty(12, "VE-TX-002", "Dallas Contemporary Mansion", "Dallas", "Texas", "Mansion", 2950000, 5, 6, 5500, 1.3, 2022, "Available", true, "2026-12-09", PROPERTY_IMAGES.mansion),

    makeProperty(13, "VE-TX-003", "Houston Waterfront Residence", "Houston", "Texas", "Waterfront", 1850000, 4, 4, 3900, 0.7, 2021, "Under Contract", false, "2026-12-02", PROPERTY_IMAGES.contemporary),

    makeProperty(14, "VE-TX-004", "San Antonio Family Estate", "San Antonio", "Texas", "Estate", 1250000, 5, 4, 4100, 1.5, 2019, "Available", false, "2026-11-26", PROPERTY_IMAGES.villa),

    makeProperty(15, "VE-TX-005", "Fort Worth Executive Residence", "Fort Worth", "Texas", "Mansion", 2250000, 5, 5, 5000, 1.7, 2020, "Sold", false, "2026-11-15", PROPERTY_IMAGES.mountain),


    // =========================================
    // TEXAS — ADDITIONAL LOCATIONS
    // =========================================

    makeProperty(41, "VE-TX-006", "The Woodlands Grand Estate", "The Woodlands", "Texas", "Estate", 3450000, 6, 7, 6500, 2.0, 2023, "Available", true, "2026-12-13", PROPERTY_IMAGES.estate),

    makeProperty(42, "VE-TX-007", "Southlake Signature Mansion", "Southlake", "Texas", "Mansion", 4250000, 6, 7, 7200, 1.8, 2024, "Available", true, "2026-12-12", PROPERTY_IMAGES.mansion),

    makeProperty(43, "VE-TX-008", "Westlake Contemporary Residence", "Westlake", "Texas", "Modern Home", 5850000, 5, 6, 6800, 2.5, 2023, "Available", true, "2026-12-11", PROPERTY_IMAGES.contemporary),



    // =========================================
    // ARIZONA — PHOENIX METROPOLITAN AREA
    // =========================================

    makeProperty(16, "VE-AZ-001", "Scottsdale Desert Grand Estate", "Scottsdale", "Arizona", "Estate", 4250000, 6, 7, 6500, 2.3, 2023, "Available", true, "2026-12-10", PROPERTY_IMAGES.ocean),

    makeProperty(17, "VE-AZ-002", "Paradise Valley Luxury Mansion", "Paradise Valley", "Arizona", "Mansion", 5750000, 6, 8, 7800, 2.8, 2024, "Available", true, "2026-12-06", PROPERTY_IMAGES.modern),

    makeProperty(18, "VE-AZ-003", "Phoenix Contemporary Residence", "Phoenix", "Arizona", "Modern Home", 1150000, 4, 3, 3200, 0.4, 2022, "Under Contract", false, "2026-12-03", PROPERTY_IMAGES.luxury),

    makeProperty(19, "VE-AZ-004", "Desert Ridge Family Residence", "Phoenix", "Arizona", "House", 895000, 4, 3, 2800, 0.35, 2020, "Available", false, "2026-11-22", PROPERTY_IMAGES.alpine),

    makeProperty(20, "VE-AZ-005", "Camelback Mountain Villa", "Scottsdale", "Arizona", "Villa", 3150000, 5, 5, 4700, 1.6, 2021, "Sold", false, "2026-11-12", PROPERTY_IMAGES.estate),



    // =========================================
    // SCOTTSDALE SIGNATURE COLLECTION
    // =========================================

    makeProperty(44, "VE-SC-001", "Scottsdale Silverleaf Estate", "Scottsdale", "Arizona", "Estate", 6850000, 6, 8, 8200, 3.1, 2024, "Available", true, "2026-12-13", PROPERTY_IMAGES.mansion),

    makeProperty(45, "VE-SC-002", "Desert Mountain Contemporary Mansion", "Scottsdale", "Arizona", "Mansion", 5250000, 5, 7, 7100, 2.4, 2023, "Available", true, "2026-12-12", PROPERTY_IMAGES.modern),

    makeProperty(46, "VE-SC-003", "Scottsdale Golf Course Residence", "Scottsdale", "Arizona", "Estate", 3950000, 5, 6, 5900, 1.5, 2022, "Available", true, "2026-12-11", PROPERTY_IMAGES.estate),

    makeProperty(47, "VE-SC-004", "Paradise Reserve Desert Villa", "Scottsdale", "Arizona", "Villa", 2850000, 4, 5, 4300, 1.1, 2023, "Available", true, "2026-12-10", PROPERTY_IMAGES.villa),

    makeProperty(48, "VE-SC-005", "Scottsdale Mountain View Retreat", "Scottsdale", "Arizona", "Mountain Retreat", 3450000, 5, 5, 5100, 2.0, 2021, "Under Contract", true, "2026-12-09", PROPERTY_IMAGES.mountain),

    makeProperty(49, "VE-SC-006", "Old Town Scottsdale Penthouse", "Scottsdale", "Arizona", "Penthouse", 1850000, 3, 3, 2900, 0.08, 2024, "Available", false, "2026-12-08", PROPERTY_IMAGES.contemporary),

    makeProperty(50, "VE-SC-007", "Scottsdale Modern Architectural Home", "Scottsdale", "Arizona", "Modern Home", 2450000, 4, 4, 3900, 0.8, 2022, "Available", false, "2026-12-07", PROPERTY_IMAGES.modern),

    makeProperty(51, "VE-SC-008", "Scottsdale Private Desert Retreat", "Scottsdale", "Arizona", "Estate", 4750000, 5, 6, 6200, 2.2, 2023, "Available", true, "2026-12-06", PROPERTY_IMAGES.ocean),



    // =========================================
    // CALIFORNIA — LOS ANGELES
    // =========================================

    makeProperty(21, "VE-CA-001", "Beverly Hills Signature Mansion", "Beverly Hills", "California", "Mansion", 8950000, 7, 9, 9200, 2.1, 2023, "Available", true, "2026-12-13", PROPERTY_IMAGES.mansion),

    makeProperty(22, "VE-CA-002", "Malibu Oceanfront Estate", "Malibu", "California", "Beachfront", 7250000, 5, 6, 6100, 1.4, 2022, "Available", true, "2026-12-08", PROPERTY_IMAGES.mountain),

    makeProperty(23, "VE-CA-003", "Hollywood Hills Modern Home", "Los Angeles", "California", "Modern Home", 2850000, 4, 4, 3900, 0.5, 2024, "Under Contract", false, "2026-12-01", PROPERTY_IMAGES.modern),

    makeProperty(24, "VE-CA-004", "Santa Monica Luxury Residence", "Santa Monica", "California", "House", 2150000, 4, 3, 3100, 0.3, 2021, "Available", false, "2026-11-24", PROPERTY_IMAGES.contemporary),

    makeProperty(25, "VE-CA-005", "Bel Air Private Estate", "Bel Air", "California", "Estate", 6500000, 6, 7, 7500, 2.4, 2020, "Sold", false, "2026-11-10", PROPERTY_IMAGES.villa),



    // =========================================
    // FLORIDA
    // =========================================

    makeProperty(26, "VE-FL-001", "Miami Beachfront Grand Estate", "Miami Beach", "Florida", "Beachfront", 5850000, 6, 7, 6900, 1.2, 2023, "Available", true, "2026-12-12", PROPERTY_IMAGES.ocean),

    makeProperty(27, "VE-FL-002", "Naples Waterfront Mansion", "Naples", "Florida", "Mansion", 3950000, 5, 6, 5800, 0.9, 2022, "Available", true, "2026-12-06", PROPERTY_IMAGES.estate),

    makeProperty(28, "VE-FL-003", "Orlando Contemporary Family Home", "Orlando", "Florida", "House", 975000, 4, 3, 3100, 0.45, 2021, "Under Contract", false, "2026-11-30", PROPERTY_IMAGES.luxury),

    makeProperty(29, "VE-FL-004", "Palm Beach Luxury Villa", "Palm Beach", "Florida", "Villa", 4650000, 5, 5, 5400, 1.1, 2020, "Available", false, "2026-11-21", PROPERTY_IMAGES.mountain),

    makeProperty(30, "VE-FL-005", "Tampa Bay Modern Residence", "Tampa", "Florida", "Modern Home", 1350000, 4, 4, 3500, 0.6, 2022, "Sold", false, "2026-11-14", PROPERTY_IMAGES.modern),



    // =========================================
    // VIRGINIA
    // =========================================

    makeProperty(31, "VE-VA-001", "McLean Grand Luxury Estate", "McLean", "Virginia", "Estate", 4250000, 6, 7, 7200, 2.2, 2023, "Available", true, "2026-12-09", PROPERTY_IMAGES.mansion),

    makeProperty(32, "VE-VA-002", "Alexandria Historic Residence", "Alexandria", "Virginia", "House", 1650000, 4, 3, 3400, 0.25, 2019, "Available", false, "2026-12-02", PROPERTY_IMAGES.alpine),

    makeProperty(33, "VE-VA-003", "Virginia Countryside Manor", "Charlottesville", "Virginia", "Mansion", 2850000, 6, 5, 5900, 4.5, 2020, "Under Contract", false, "2026-11-27", PROPERTY_IMAGES.villa),

    makeProperty(34, "VE-VA-004", "Arlington Contemporary Home", "Arlington", "Virginia", "Modern Home", 1250000, 4, 3, 2900, 0.2, 2022, "Available", false, "2026-11-19", PROPERTY_IMAGES.contemporary),

    makeProperty(35, "VE-VA-005", "Richmond Executive Estate", "Richmond", "Virginia", "Estate", 1950000, 5, 4, 4600, 1.8, 2018, "Sold", false, "2026-11-08", PROPERTY_IMAGES.estate),



    // =========================================
    // TENNESSEE
    // =========================================

    makeProperty(36, "VE-TN-001", "Nashville Grand Country Estate", "Nashville", "Tennessee", "Estate", 3250000, 6, 6, 6200, 3.1, 2023, "Available", true, "2026-12-11", PROPERTY_IMAGES.mountain),

    makeProperty(37, "VE-TN-002", "Franklin Luxury Family Mansion", "Franklin", "Tennessee", "Mansion", 2450000, 5, 5, 5100, 1.7, 2022, "Available", true, "2026-12-04", PROPERTY_IMAGES.modern),

    makeProperty(38, "VE-TN-003", "Chattanooga Mountain Residence", "Chattanooga", "Tennessee", "Mountain Retreat", 1150000, 4, 3, 3200, 1.4, 2020, "Under Contract", false, "2026-11-29", PROPERTY_IMAGES.alpine),

    makeProperty(39, "VE-TN-004", "Memphis Contemporary Estate", "Memphis", "Tennessee", "Modern Home", 875000, 4, 3, 3000, 0.8, 2021, "Available", false, "2026-11-17", PROPERTY_IMAGES.luxury),

    makeProperty(40, "VE-TN-005", "Knoxville Private Luxury Villa", "Knoxville", "Tennessee", "Villa", 1750000, 5, 4, 4300, 1.2, 2019, "Sold", false, "2026-11-05", PROPERTY_IMAGES.villa)

];
