import {Box,Grid,Typography,Card,CardMedia,} from "@mui/material";
export default function BlogPages() {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: "#fff" }}>
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={8}>

          <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
            {["INDUSTRY", "HARDWARE", "INTEL", "DONALD TRUMP"].map((tag) => (
              <Typography
                key={tag}
                variant="caption"
                sx={{
                  backgroundColor: "#eee",
                  px: 1.2,
                  py: 0.4,
                  borderRadius: "3px",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  textTransform: "uppercase",
                  color: "#555",
                }}
              >
                {tag}
              </Typography>
            ))}
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              mb: 1,
              color: "#222",
              textAlign: "left",
              fontSize: { xs: "1.6rem", md: "2rem" },
            }}
          >
            Intel CEO calls China ties allegations "misinformation" after Trump
            demands resignation
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              fontSize: "1.1rem",
              color: "#444",
              mb: 1.5,
              textAlign: "left",
            }}
          >
            Lip-Bu Tan reaffirms commitment to US' chipmaking competitiveness
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 3,
              fontSize: "0.9rem",
              textAlign: "left",
              color: "#777",
            }}
          >
            By Daniel Sims • August 8, 2025 at 5:21 PM | 32 comments
          </Typography>

          <Card
            sx={{
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              mb: 1,
              borderRadius: 0,
            }}
          >
            <CardMedia
              component="img"
              height="400"
              image="https://www.techspot.com/images2/news/bigimage/2025/08/2025-08-08-image-24-j.webp"
              alt="Intel CEO"
            />
          </Card>

          <Typography
            variant="caption"
            sx={{
              display: "block",
              textAlign: "center",
              mt: 1,
              mb: 3,
              color: "#777",
              fontSize: "0.85rem",
            }}
          >
            Serving tech enthusiasts for over 25 years. TechSpot means tech
            analysis and advice you can trust.
          </Typography>

          <Box sx={{ textAlign: "left", lineHeight: 1.8 }}>
            <Typography variant="body1" sx={{ mb: 2 }}>
              <b>A HOT POTATO:</b> Intel CEO Lip-Bu Tan has described recent
              suspicion about his past dealings with China as “misinformation,”
              as the company works to resolve the matter with the Trump
              administration. The US government is targeting the chipmaker’s
              boss during a prolonged crisis for the company, which is
              struggling to salvage its manufacturing business.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              In a letter to Intel staff, Tan confirmed that the company is
              meeting with the Trump administration to address allegations
              about his ties to China. He also reaffirmed his commitment to
              strengthening the US position in the semiconductor industry.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              The controversy began when, citing national security concerns, US
              Republican Senator Tom Cotton questioned Intel’s board of
              directors about Tan’s large investments in Chinese chip companies
              and Cadence’s violation of US export laws concerning China during
              his time as Cadence CEO.
            </Typography>

            <Typography variant="body1">
              Cadence Design Systems recently pleaded guilty to knowingly
              exporting restricted electronic design automation tools and
              semiconductor intellectual property to China’s National
              University of Defense Technology between 2015 and 2021. Tan led
              the company from 2008 to 2021 and served as executive chairman
              until May 2023.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}