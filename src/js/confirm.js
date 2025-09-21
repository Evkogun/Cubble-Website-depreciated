// ===========================
// Supabase Initialization
// ===========================
const supabaseUrl = "https://nwnszbtxvpbxkspcooyi.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53bnN6YnR4dnBieGtzcGNvb3lpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzODQwNDMsImV4cCI6MjA2ODk2MDA0M30.RykiTWCvNpDUe_EiPbo3_lduV5gXxO2e5b6tTPDClIE";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

const confirmContainer = document.getElementById('confirmContainer');
const successContainer = document.getElementById('successContainer');
(async () => {
  try {
    // Get session (if any)
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;

    if (!session) {
      confirmContainer.innerHTML = "<p>Invalid or expired confirmation link.</p>";
      return;
    }

    const user = session.user;
    console.log("Confirmed user:", user);

    const { data: existing, error: selectError } = await supabase
      .from("Login")
      .select("id")
      .eq("id", user.id)
      .single();

    if (selectError && selectError.code !== "PGRST116") {
      throw selectError;
    }

    if (!existing) {
      // Insert into Login table
      const { error: insertError } = await supabase
        .from("Login")
        .insert([
          { id: user.id, email: user.email, created_at: new Date().toISOString() }
        ]);

      if (insertError) throw insertError;
      console.log("Inserted into Login table");
    } else {
      console.log("User already in Login table");
    }

    confirmContainer.style.display = "none";
    successContainer.style.display = "block";

  } catch (err) {
    console.error("Confirmation handling error:", err);
    confirmContainer.innerHTML = `<p>Error confirming your account: ${err.message}</p>`;
  }
})();

